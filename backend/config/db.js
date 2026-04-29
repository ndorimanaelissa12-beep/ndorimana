import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/garage_management';

const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    console.warn(
      '\n⚠️  MONGODB NOT RUNNING\n' +
      '   The server will continue running, but database features will not work.\n' +
      '   To fix this:\n' +
      '   1. Make sure MongoDB is installed: https://www.mongodb.com/try/download/community\n' +
      '   2. Start MongoDB service:  net start MongoDB  (Windows)\n' +
      '   3. Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas\n' +
      '   4. Then set MONGO_URI in your backend/.env file\n'
    );
    // Don't exit — let the server stay up so other features can still be tested
  }
};

export default connectDB;
