const mongoose = require('mongoose');

const connectDB = async () => {
  const URL = process.env.MONGO_URL;
  try {
    await mongoose.connect(URL);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.log('error connecting to MongoDB', err.message);
  }
};

module.exports = connectDB;
