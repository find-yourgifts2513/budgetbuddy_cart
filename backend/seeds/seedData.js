import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Budget from '../models/Budget.js';
import { mockUsers, mockProducts, mockOrders, mockBudgets } from '../utils/mockStore.js';
import { fetchEnrichedProducts } from '../utils/fakeStoreClient.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/budgetbuddy';
    console.log(`Connecting to MongoDB at: ${mongoURI}`);
    await mongoose.connect(mongoURI);

    console.log('Clearing existing collections...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Budget.deleteMany({});

    console.log('Seeding Users...');
    // Directly insert pre-hashed users
    const createdUsers = await User.insertMany(mockUsers);
    console.log(`Created ${createdUsers.length} users (Admin & User)`);

    console.log('Fetching and enriching FakeStoreAPI products...');
    const productsToSeed = await fetchEnrichedProducts();
    const createdProducts = await Product.insertMany(productsToSeed);
    console.log(`Created ${createdProducts.length} enriched products`);

    console.log('Seeding initial Orders...');
    const createdOrders = await Order.insertMany(mockOrders);
    console.log(`Created ${createdOrders.length} sample orders`);

    console.log('Seeding initial Budget tracking...');
    const budgetList = Object.values(mockBudgets);
    const createdBudgets = await Budget.insertMany(budgetList);
    console.log(`Created ${createdBudgets.length} budget tracking records`);

    console.log('✨ Database Seeding Completed Successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedDatabase();
