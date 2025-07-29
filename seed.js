const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const { User, Category, City, Product, FAQ } = require('./schema');

dotenv.config();

mongoose.connect(process.env.ATLAS_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('Connected to MongoDB Atlas for seeding'))
  .catch(err => console.error('MongoDB connection error:', err));

const categories = [
  { id: 'birthday', name: 'Birthday', backgroundClass: 'bg-[url(/images/decoration.jpg)] bg-cover' },
  { id: 'anniversary', name: 'Anniversary', backgroundClass: 'bg-[url(/images/decoration.jpg)] bg-cover' },
  { id: 'wedding', name: 'Wedding', backgroundClass: 'bg-[url(/images/decoration.jpg)] bg-cover' },
  { id: 'baby-shower', name: 'Baby Shower', backgroundClass: 'bg-[url(/images/decoration.jpg)] bg-cover' },
  { id: 'graduation', name: 'Graduation', backgroundClass: 'bg-[url(/images/decoration.jpg)] bg-cover' },
  { id: 'festival', name: 'Festival', backgroundClass: 'bg-[url(/images/decoration.jpg)] bg-cover' },
];

const cities = [
  { name: 'Mumbai', imageClass: 'bg-[url(/images/mumbai-bg.jpg)] bg-cover' },
  { name: 'Delhi', imageClass: 'bg-[url(/images/delhi-bg.jpg)] bg-cover' },
  { name: 'Bangalore', imageClass: 'bg-[url(/images/bangalore-bg.jpg)] bg-cover' },
  { name: 'Chennai', imageClass: 'bg-[url(/images/chennai-bg.jpg)] bg-cover' },
  { name: 'Kolkata', imageClass: 'bg-[url(/images/kolkata-bg.jpg)] bg-cover' },
  { name: 'Hyderabad', imageClass: 'bg-[url(/images/hyderabad-bg.jpg)] bg-cover' },
];

const products = [
  { name: 'Birthday Balloons', description: 'Colorful helium balloons', imageUrl: '/images/decoration.jpg', currentPrice: 500, originalPrice: 600, rating: 4.5, ratingCount: 100, categoryId: 'birthday', city: 'Mumbai', stockQuantity: 50 },
  { name: 'Party Banner', description: 'Customizable birthday banner', imageUrl: '/images/decoration.jpg', currentPrice: 300, originalPrice: 400, rating: 4.2, ratingCount: 80, categoryId: 'birthday', city: 'Delhi', stockQuantity: 30 },
  { name: 'Cake Toppers', description: 'Personalized cake toppers', imageUrl: '/images/cake-toppers.jpg', currentPrice: 200, originalPrice: 250, rating: 4.0, ratingCount: 60, categoryId: 'birthday', city: 'Bangalore', stockQuantity: 40 },
  { name: 'Confetti', description: 'Biodegradable confetti', imageUrl: '/images/confetti.jpg', currentPrice: 150, originalPrice: 200, rating: 4.3, ratingCount: 90, categoryId: 'birthday', city: 'Chennai', stockQuantity: 100 },
  { name: 'Anniversary Banner', description: 'Custom anniversary banner', imageUrl: '/images/anniv-banner.jpg', currentPrice: 350, originalPrice: 450, rating: 4.1, ratingCount: 70, categoryId: 'anniversary', city: 'Chennai', stockQuantity: 20 },
  { name: 'Rose Petals', description: 'Fresh rose petals', imageUrl: '/images/rose-petals.jpg', currentPrice: 250, originalPrice: 300, rating: 4.6, ratingCount: 120, categoryId: 'anniversary', city: 'Mumbai', stockQuantity: 60 },
  { name: 'Candle Set', description: 'Romantic candle set', imageUrl: '/images/candle-set.jpg', currentPrice: 400, originalPrice: 500, rating: 4.4, ratingCount: 95, categoryId: 'anniversary', city: 'Delhi', stockQuantity: 30 },
  { name: 'Photo Frame', description: 'Custom photo frame', imageUrl: '/images/photo-frame.jpg', currentPrice: 600, originalPrice: 750, rating: 4.7, ratingCount: 110, categoryId: 'anniversary', city: 'Kolkata', stockQuantity: 25 },
  { name: 'Wedding Arch', description: 'Floral wedding arch', imageUrl: '/images/wedding-arch.jpg', currentPrice: 5000, originalPrice: 6000, rating: 4.8, ratingCount: 200, categoryId: 'wedding', city: 'Bangalore', stockQuantity: 10 },
  { name: 'Table Centerpiece', description: 'Elegant table centerpiece', imageUrl: '/images/centerpiece.jpg', currentPrice: 800, originalPrice: 1000, rating: 4.5, ratingCount: 150, categoryId: 'wedding', city: 'Hyderabad', stockQuantity: 15 },
  { name: 'Bridal Bouquet', description: 'Custom bridal bouquet', imageUrl: '/images/bridal-bouquet.jpg', currentPrice: 1200, originalPrice: 1500, rating: 4.9, ratingCount: 180, categoryId: 'wedding', city: 'Mumbai', stockQuantity: 12 },
  { name: 'Garland', description: 'Traditional wedding garland', imageUrl: '/images/garland.jpg', currentPrice: 700, originalPrice: 900, rating: 4.3, ratingCount: 130, categoryId: 'wedding', city: 'Delhi', stockQuantity: 20 },
  { name: 'Baby Balloon Arch', description: 'Pastel balloon arch', imageUrl: '/images/baby-balloon-arch.jpg', currentPrice: 2000, originalPrice: 2500, rating: 4.6, ratingCount: 140, categoryId: 'baby-shower', city: 'Chennai', stockQuantity: 15 },
  { name: 'Themed Banner', description: 'Custom baby shower banner', imageUrl: '/images/themed-banner.jpg', currentPrice: 350, originalPrice: 450, rating: 4.2, ratingCount: 90, categoryId: 'baby-shower', city: 'Kolkata', stockQuantity: 25 },
  { name: 'Diaper Cake', description: 'Decorative diaper cake', imageUrl: '/images/diaper-cake.jpg', currentPrice: 800, originalPrice: 1000, rating: 4.4, ratingCount: 110, categoryId: 'baby-shower', city: 'Mumbai', stockQuantity: 10 },
  { name: 'Welcome Sign', description: 'Baby shower welcome sign', imageUrl: '/images/welcome-sign.jpg', currentPrice: 400, originalPrice: 500, rating: 4.1, ratingCount: 80, categoryId: 'baby-shower', city: 'Delhi', stockQuantity: 30 },
  { name: 'Graduation Banner', description: 'Custom graduation banner', imageUrl: '/images/grad-banner.jpg', currentPrice: 350, originalPrice: 450, rating: 4.3, ratingCount: 100, categoryId: 'graduation', city: 'Bangalore', stockQuantity: 20 },
  { name: 'Cap Decor', description: 'Personalized cap decoration', imageUrl: '/images/cap-decor.jpg', currentPrice: 250, originalPrice: 300, rating: 4.0, ratingCount: 70, categoryId: 'graduation', city: 'Hyderabad', stockQuantity: 25 },
  { name: 'Photo Booth Props', description: 'Graduation photo booth props', imageUrl: '/images/photo-props.jpg', currentPrice: 300, originalPrice: 400, rating: 4.5, ratingCount: 120, categoryId: 'graduation', city: 'Chennai', stockQuantity: 30 },
  { name: 'Congrats Balloons', description: 'Congratulatory balloons', imageUrl: '/images/congrats-balloons.jpg', currentPrice: 500, originalPrice: 600, rating: 4.2, ratingCount: 90, categoryId: 'graduation', city: 'Mumbai', stockQuantity: 40 },
  { name: 'Diwali Lanterns', description: 'Traditional Diwali lanterns', imageUrl: '/images/diwali-lanterns.jpg', currentPrice: 400, originalPrice: 500, rating: 4.6, ratingCount: 150, categoryId: 'festival', city: 'Delhi', stockQuantity: 50 },
  { name: 'Rangoli Kit', description: 'Colorful rangoli kit', imageUrl: '/images/rangoli-kit.jpg', currentPrice: 200, originalPrice: 250, rating: 4.3, ratingCount: 100, categoryId: 'festival', city: 'Kolkata', stockQuantity: 60 },
  { name: 'Festive Lights', description: 'Decorative festive lights', imageUrl: '/images/festive-lights.jpg', currentPrice: 600, originalPrice: 750, rating: 4.7, ratingCount: 130, categoryId: 'festival', city: 'Mumbai', stockQuantity: 40 },
  { name: 'Festival Banner', description: 'Custom festival banner', imageUrl: '/images/festival-banner.jpg', currentPrice: 350, originalPrice: 450, rating: 4.4, ratingCount: 110, categoryId: 'festival', city: 'Chennai', stockQuantity: 30 },
];

const faqs = [
  { question: 'What types of events does Evenizers cater to?', answer: 'Evenizers provides decorations for birthdays, anniversaries, weddings, baby showers, graduations, and festivals, with customizable options for each.' },
  { question: 'How can I place an order?', answer: 'Browse our products, add items to your cart, and proceed to checkout. You’ll need to log in or create an account to complete your order.' },
  { question: 'Do you offer delivery in my city?', answer: 'We serve multiple cities including Mumbai, Delhi, Bangalore, Chennai, Kolkata, and Hyderabad. Select your city in the search bar to see available products.' },
  { question: 'Can I customize my decorations?', answer: 'Yes, many of our products can be customized. Contact us after placing your order to discuss specific requirements.' },
  { question: 'What is your return policy?', answer: 'We accept returns within 7 days of delivery if the product is unused and in original condition. Check our Terms & Conditions for details.' },
  { question: 'How long does delivery take?', answer: 'Delivery times vary by city but typically take 2-5 business days. You’ll receive tracking details once your order is shipped.' },
  { question: 'Are your products eco-friendly?', answer: 'We offer eco-friendly options like biodegradable confetti and sustainable materials where possible. Look for eco-friendly tags on product pages.' },
  { question: 'How do I contact customer support?', answer: 'Reach out via our Contact Us page or email us at support@evenizers.com. We’re available 9 AM to 6 PM IST.' },
];

async function seed() {
  try {
    await User.deleteMany({});
    await Category.deleteMany({});
    await City.deleteMany({});
    await Product.deleteMany({});
    await FAQ.deleteMany({});

    const hashedPassword = await bcrypt.hash('password123', 10);
    await User.create([
      { userId: 'test-user', name: 'Test User', email: 'test@example.com', password: hashedPassword },
      { userId: 'user2', name: 'Jane Doe', email: 'jane@example.com', password: hashedPassword },
    ]);
    await Category.insertMany(categories);
    await City.insertMany(cities);
    await Product.insertMany(products);
    await FAQ.insertMany(faqs);

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
}

seed();
