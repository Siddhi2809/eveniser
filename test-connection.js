require('dotenv').config();
const mongoose = require('mongoose');
mongoose.connect(process.env.ATLAS_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB Atlas');
  mongoose.connection.close();
}).catch(err => {
  console.error('Connection error:', err);
});