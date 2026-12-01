import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, getDBStatus } from './config/db.js';
import { errorHandler } from './middleware/error.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import wishlistRoutes from './routes/wishlistRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} [${req.method}] ${req.originalUrl}`);
  next();
});

// Root Health & System Status Endpoint
app.get('/', (req, res) => {
  res.json({
    project: 'BudgetBuddy Cart',
    version: '1.0.0 - AIML Mini Project Edition',
    status: 'Active & Operational',
    database: getDBStatus() ? 'MongoDB Atlas (Connected)' : 'In-Memory Resiliency Mode (Active)',
    endpoints: {
      auth: '/api/auth',
      products: 'axios.get(`${API_URL}/api/products`)',
      cart: '/api/cart',
      wishlist: '/api/wishlist',
      orders: '/api/orders',
      budget: '/api/budget',
      ai: '/api/ai',
      admin: '/api/admin'
    },
    demoCredentials: {
      admin: 'admin@budgetbuddy.com / admin123',
      user: 'user@budgetbuddy.com / user123'
    }
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/budget', budgetRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 BudgetBuddy Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  console.log(`🌐 API Base URL: http://localhost:${PORT}`);
  console.log(`📚 Mini Project: BE AIML - Smart Shopping & Budget AI`);
  console.log(`=======================================================`);
});
