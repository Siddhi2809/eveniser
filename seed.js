require('dotenv').config();
const mongoose = require('mongoose');

// Define schemas and models
const categorySchema = new mongoose.Schema({
  name: String,
  id: String,
  backgroundClass: String,
});

const productSchema = new mongoose.Schema({
  categoryId: String,
  name: String,
  imageUrl: String,
  currentPrice: Number,
  originalPrice: Number,
  rating: Number,
  ratingCount: Number,
});

const testimonialSchema = new mongoose.Schema({
  name: String,
  avatarUrl: String,
  text: String,
  verified: Boolean,
});

const citySchema = new mongoose.Schema({
  name: String,
  imageClass: String,
});

const faqSchema = new mongoose.Schema({
  question: String,
  answer: String,
});

const userSchema = new mongoose.Schema({
  email: String,
  password: String, // Plain text password
  name: String,
  createdAt: Date,
});

const Category = mongoose.model('Category', categorySchema);
const Product = mongoose.model('Product', productSchema);
const Testimonial = mongoose.model('Testimonial', testimonialSchema);
const City = mongoose.model('City', citySchema);
const Faq = mongoose.model('Faq', faqSchema);
const User = mongoose.model('User', userSchema);

// MongoDB Atlas Connection
const atlasConnectionString = process.env.ATLAS_URI;

mongoose.connect(atlasConnectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(async () => {
  console.log('Connected to MongoDB Atlas');

  try {
    // Clear existing data
    await Category.deleteMany();
    await Product.deleteMany();
    await Testimonial.deleteMany();
    await City.deleteMany();
    await Faq.deleteMany();
    await User.deleteMany();

    // Seed Categories
    const categories = [
      { name: 'Birthday Decoration', id: 'birthday', backgroundClass: 'birthday-bg' },
      { name: 'Kids Decoration', id: 'kids', backgroundClass: 'kids-bg' },
      { name: 'Newborn Welcome', id: 'babywelcome', backgroundClass: 'newborn-bg' },
      { name: 'Anniversary Decoration', id: 'anniversary', backgroundClass: 'anniversary-bg' },
      { name: 'Baby Shower', id: 'babyshower', backgroundClass: 'baby-shower-bg' },
      { name: 'First Night', id: 'firstnight', backgroundClass: 'first-night-bg' },
    ];
    await Category.insertMany(categories);
    console.log('Categories seeded');

    // Seed Products
    const products = [
      {
        categoryId: 'birthday',
        name: 'Ring Setup with Led Lights',
        imageUrl: 'https://picsum.photos/seed/ring-setup/300/200',
        currentPrice: 4999,
        originalPrice: 6999,
        rating: 4.8,
        ratingCount: 276,
      },
      {
        categoryId: 'birthday',
        name: 'Gold Birthday Hall Decoration',
        imageUrl: 'https://picsum.photos/seed/gold-hall/300/200',
        currentPrice: 2499,
        originalPrice: 3999,
        rating: 4.9,
        ratingCount: 410,
      },
      {
        categoryId: 'anniversary',
        name: 'Anniversary Stage Decoration',
        imageUrl: 'https://picsum.photos/seed/anniversary-stage/300/200',
        currentPrice: 14999,
        originalPrice: 19999,
        rating: 4.5,
        ratingCount: 74,
      },
      {
        categoryId: 'anniversary',
        name: 'Anniversary Balloon Room Decoration',
        imageUrl: 'https://picsum.photos/seed/anniversary-balloon/300/200',
        currentPrice: 2599,
        originalPrice: 3599,
        rating: 4.6,
        ratingCount: 73,
      },
      {
        categoryId: 'babyshower',
        name: 'Baby Blue Shower Setup',
        imageUrl: 'https://picsum.photos/seed/baby-blue/300/200',
        currentPrice: 3999,
        originalPrice: 5499,
        rating: 4.6,
        ratingCount: 180,
      },
      {
        categoryId: 'babyshower',
        name: 'Pink Shower Theme',
        imageUrl: 'https://picsum.photos/seed/pink-shower/300/200',
        currentPrice: 4499,
        originalPrice: 6999,
        rating: 4.7,
        ratingCount: 220,
      },
      {
        categoryId: 'babywelcome',
        name: 'Baby Blue Welcome',
        imageUrl: 'https://picsum.photos/seed/baby-welcome-blue/300/200',
        currentPrice: 3999,
        originalPrice: 5499,
        rating: 4.6,
        ratingCount: 180,
      },
      {
        categoryId: 'babywelcome',
        name: 'Pink Welcome Theme',
        imageUrl: 'https://picsum.photos/seed/baby-welcome-pink/300/200',
        currentPrice: 4499,
        originalPrice: 6999,
        rating: 4.7,
        ratingCount: 220,
      },
      {
        categoryId: 'kids',
        name: 'Cartoon Theme Setup',
        imageUrl: 'https://picsum.photos/seed/cartoon-theme/300/200',
        currentPrice: 2999,
        originalPrice: 4499,
        rating: 4.7,
        ratingCount: 320,
      },
      {
        categoryId: 'kids',
        name: 'Superhero Theme',
        imageUrl: 'https://picsum.photos/seed/superhero/300/200',
        currentPrice: 3499,
        originalPrice: 5999,
        rating: 4.8,
        ratingCount: 450,
      },
      {
        categoryId: 'firstnight',
        name: 'Rose Petal Setup',
        imageUrl: 'https://picsum.photos/seed/rose-petals/300/200',
        currentPrice: 5999,
        originalPrice: 7999,
        rating: 4.8,
        ratingCount: 150,
      },
      {
        categoryId: 'firstnight',
        name: 'Candle Light Decor',
        imageUrl: 'https://picsum.photos/seed/candle-light/300/200',
        currentPrice: 6499,
        originalPrice: 8999,
        rating: 4.9,
        ratingCount: 180,
      },
    ];
    await Product.insertMany(products);
    console.log('Products seeded');

    // Seed Testimonials
    const testimonials = [
      {
        name: 'Anjali Garg',
        avatarUrl: 'https://i.pravatar.cc/50?img=1',
        text: 'It was a wonderful and polite setup team. They are prepared to deliver decorations according to the client requirements. Loved them. 💚',
        verified: true,
      },
      {
        name: 'Avinish Gandhi',
        avatarUrl: 'https://i.pravatar.cc/50?img=2',
        text: 'I really identify ideas special from them and everyone they built come out looking absolutely fabulous. Professional service and unmatched quality.',
        verified: true,
      },
      {
        name: 'Sandali Deshpande',
        avatarUrl: 'https://i.pravatar.cc/50?img=3',
        text: 'They are amazing job. Have booked me one balloon party and they are done it fantastically. Just awesome is that party was during our pandemic phase but everyone followed so much. Appreciate. 👍',
        verified: true,
      },
      {
        name: 'Mya Thanlwn',
        avatarUrl: 'https://i.pravatar.cc/50?img=4',
        text: 'Thank you for the wonderful session execution would be my recommendation... just at time and did great job with creativity and is the best one for the decoration service in Mumbai...',
        verified: true,
      },
    ];
    await Testimonial.insertMany(testimonials);
    console.log('Testimonials seeded');

    // Seed Cities
    const cities = [
      { name: 'Delhi', imageClass: 'delhi-img' },
      { name: 'Mumbai', imageClass: 'mumbai-img' },
      { name: 'Kolkata', imageClass: 'kolkata-img' },
      { name: 'Pune', imageClass: 'pune-img' },
    ];
    await City.insertMany(cities);
    console.log('Cities seeded');

    // Seed FAQs
    const faqs = [
      {
        question: 'How far in advance should I book my decoration service?',
        answer: 'We recommend booking at least 7-10 days in advance to ensure availability and proper planning. However, we do accommodate last-minute bookings based on availability.',
      },
      {
        question: 'Do you provide decorations in all listed cities?',
        answer: 'Yes, we provide decoration services in Delhi, Mumbai, Bangalore, Kolkata, Hyderabad, Pune, and other major cities. Contact us to confirm availability in your area.',
      },
      {
        question: 'Can I customize the decoration according to my preferences?',
        answer: 'Absolutely! We offer fully customizable decoration services. Share your ideas, color preferences, and theme, and our team will create a personalized setup just for you.',
      },
      {
        question: 'What is included in the decoration package?',
        answer: 'Our packages typically include balloons, banners, lighting, setup, and cleanup. Specific inclusions vary by package. Contact us for detailed information about your chosen decoration.',
      },
      {
        question: 'How long does the setup take?',
        answer: 'Setup time varies depending on the complexity of the decoration. Simple setups take 1-2 hours, while elaborate decorations may take 3-4 hours. We\'ll provide an estimated timeline when you book.',
      },
      {
        question: 'Do you offer cleanup services after the event?',
        answer: 'Yes, cleanup is included in all our decoration packages. Our team will return to remove all decorations and leave your space clean and tidy.',
      },
    ];
    await Faq.insertMany(faqs);
    console.log('FAQs seeded');

    // Seed Users
    const users = [
      {
        email: 'test@example.com',
        password: 'password123', // Plain text password
        name: 'Test User',
        createdAt: new Date(),
      },
    ];
    await User.insertMany(users);
    console.log('Users seeded');

    console.log('Database seeded successfully');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
}).catch(err => {
  console.error('MongoDB Atlas connection error:', err);
});