import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/budgetbuddy';

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log(` MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`⚠️ MongoDB Connection Failed (${error.message}).`);
    console.warn(`⚡ BudgetBuddy Backend will run with high-resiliency local memory store for instant demo/viva evaluation!`);
    isConnected = false;
  }
};

export const getDBStatus = () => isConnected;
