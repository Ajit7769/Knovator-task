import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const url = process.env.MONGODB_URI;
    console.log("url :::" , url)
    if (!url) {
      throw new Error('MongoDB URI is not defined');
    }
    // await mongoose.connect(url);
    await mongoose.connect(url, {
      maxPoolSize: 10,       // keep up to 10 sockets ready
      minPoolSize: 2,        // maintain at least 2 idle sockets
      serverSelectionTimeoutMS: 5000, // fail fast if no server is found
      socketTimeoutMS: 45000, // timeout for inactive sockets
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};
