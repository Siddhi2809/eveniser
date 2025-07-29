const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv'); // Keep for local development
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
// Path is correct for schema.js being in the parent directory of 'api'
const { User, Category, City, Product, Cart, Order, FAQ } = require('../schema');

// Load .env variables for local development (Render injects them directly)
dotenv.config();

const app = express();
// Render will provide process.env.PORT when deployed
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 🔥 REMOVE THIS LINE:
// app.use(express.static(path.join(__dirname, 'public')));
// This line is no longer needed because:
// 1. Your 'public' folder is now at the root level of your project.
// 2. You will deploy your 'public' folder as a separate 'Static Site' service on Render.
//    The backend (this server.js) will only handle API requests.

// ✅ MongoDB Atlas connection
mongoose.connect(process.env.ATLAS_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  // Consider adding connection pooling options for production if needed
  // poolSize: 10, // Example: Set max pool size if you expect high concurrent connections
}).then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => console.error('MongoDB connection error:', err));

// ----------------- API Routes -----------------
// (All your existing API routes go here - they are perfect as is)

// Signup
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    const user = await User.create({
      userId,
      name,
      email,
      password: hashedPassword,
    });
    console.log('User signed up:', { userId, email });
    res.status(201).json({ message: 'Signup successful', userId });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Failed to sign up' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).json({ error: 'Invalid email or password' });
    res.json({ message: 'Login successful', userId: user.userId });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// Categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Cities
app.get('/api/cities', async (req, res) => {
  try {
    const cities = await City.find();
    res.json(cities);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cities' });
  }
});

// Products by category
app.get('/api/products/:categoryId', async (req, res) => {
  try {
    const { minPrice, maxPrice, minRating, sort, page = 1, limit = 12, city } = req.query;
    const query = { categoryId: req.params.categoryId };
    if (minPrice) query.currentPrice = { ...query.currentPrice, $gte: Number(minPrice) };
    if (maxPrice) query.currentPrice = { ...query.currentPrice, $lte: Number(maxPrice) };
    if (minRating) query.rating = { $gte: Number(minRating) };
    if (city) query.city = city;

    const sortOptions = {};
    if (sort === 'price-asc') sortOptions.currentPrice = 1;
    else if (sort === 'price-desc') sortOptions.currentPrice = -1;
    else if (sort === 'rating-desc') sortOptions.rating = -1;

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(query).sort(sortOptions).skip(skip).limit(Number(limit)),
      Product.countDocuments(query),
    ]);
    res.json({
      products: products || [],
      total: total || 0,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)) || 1,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Product by ID
app.get('/api/products/id/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Search
app.get('/api/search', async (req, res) => {
  try {
    const { q, city, minPrice, maxPrice, minRating, sort, page = 1, limit = 12 } = req.query;
    if (!q) return res.status(400).json({ error: 'Query is required' });

    const query = {
      name: { $regex: q, $options: 'i' },
      ...(city && { city }),
    };
    if (minPrice) query.currentPrice = { ...query.currentPrice, $gte: Number(minPrice) };
    if (maxPrice) query.currentPrice = { ...query.currentPrice, $lte: Number(maxPrice) };
    if (minRating) query.rating = { $gte: Number(minRating) };

    const sortOptions = {};
    if (sort === 'price-asc') sortOptions.currentPrice = 1;
    else if (sort === 'price-desc') sortOptions.currentPrice = -1;
    else if (sort === 'rating-desc') sortOptions.rating = -1;

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(query).sort(sortOptions).skip(skip).limit(Number(limit)),
      Product.countDocuments(query),
    ]);
    res.json({
      products: products || [],
      total: total || 0,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)) || 1,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to search products' });
  }
});

// Cart
app.get('/api/cart', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'User ID is required' });
    let cart = await Cart.findOne({ userId }).populate('items.productId');
    if (!cart) cart = await Cart.create({ userId, items: [] });

    const total = cart.items.reduce((sum, item) => {
      return sum + (item.productId ? item.productId.currentPrice * item.quantity : 0);
    }, 0);
    res.json({ ...cart.toObject(), total });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

app.post('/api/cart/add', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    if (!userId || !productId || !quantity) return res.status(400).json({ error: 'Missing fields' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.stockQuantity < quantity) return res.status(400).json({ error: 'Insufficient stock' });

    let cart = await Cart.findOne({ userId });
    if (!cart) cart = await Cart.create({ userId, items: [] });

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    cart.updatedAt = new Date();
    await cart.save();
    res.json({ message: 'Product added to cart' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

app.post('/api/cart/remove', async (req, res) => {
  try {
    const { userId, productId } = req.body;
    if (!userId || !productId) return res.status(400).json({ error: 'Missing fields' });

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);
    cart.updatedAt = new Date();
    await cart.save();
    res.json({ message: 'Product removed from cart' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove from cart' });
  }
});

app.post('/api/cart/clear', async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: 'User ID is required' });

    await Cart.findOneAndUpdate({ userId }, { items: [], updatedAt: new Date() });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

// Orders
app.post('/api/orders', async (req, res) => {
  try {
    const { userId, items, shipping } = req.body;
    if (!userId || !items || !shipping) return res.status(400).json({ error: 'Missing fields' });

    const products = await Product.find({ _id: { $in: items.map(i => i.productId) } });
    const totalAmount = items.reduce((sum, item) => {
      const product = products.find(p => p._id.toString() === item.productId);
      return sum + (product ? product.currentPrice * item.quantity : 0);
    }, 0);

    const order = await Order.create({
      userId,
      items: items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: products.find(p => p._id.toString() === item.productId)?.currentPrice || 0,
      })),
      totalAmount,
      shipping,
    });

    await Cart.findOneAndUpdate({ userId }, { items: [], updatedAt: new Date() });
    res.json({ message: 'Order placed successfully', order });
  } catch (error) {
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// FAQs
app.get('/api/faqs', async (req, res) => {
  try {
    const faqs = await FAQ.find();
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch FAQs' });
  }
});

// ----------------- Start Server -----------------
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});