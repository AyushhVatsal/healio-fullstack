import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI_NOT_DEFINED');
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ Database connection failed');

    if (process.env.NODE_ENV === 'development') {
      console.error(error);
    }

    process.exit(1); // Exit process if DB fails
  }
};

export default connectDB;