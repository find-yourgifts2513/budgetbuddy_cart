import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Budget from '../models/Budget.js';
import { getDBStatus } from '../config/db.js';
import { mockUsers } from '../utils/mockStore.js';

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'budgetbuddy_super_secret_jwt_key_2026_aiml_project',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

// @desc    Register new user
// @route   POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, password, monthlyBudget, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password'
      });
    }

    const budgetVal = Number(monthlyBudget) || 15000;

    if (getDBStatus()) {
      const userExists = await User.findOne({ email: email.toLowerCase() });
      if (userExists) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists'
        });
      }

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        monthlyBudget: budgetVal,
        phone: phone || '+91 98765 43210'
      });

      // Initialize monthly budget record
      const currentMonth = new Date().toISOString().slice(0, 7);
      await Budget.create({
        userId: user._id,
        month: currentMonth,
        budgetAmount: budgetVal,
        currentSpent: 0,
        savingsGenerated: 0,
        alerts: [{
          type: 'INFO',
          message: `Budget initiated at ₹${budgetVal.toLocaleString('en-IN')} for ${currentMonth}`,
          threshold: 0
        }]
      });

      const token = generateToken(user._id);

      return res.status(201).json({
        success: true,
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          monthlyBudget: user.monthlyBudget,
          currency: user.currency,
          phone: user.phone,
          savedAddresses: user.savedAddresses
        }
      });
    } else {
      // Mock store fallback
      const exists = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists'
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync(password, salt);
      const newUser = {
        _id: 'usr_' + Date.now(),
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: 'user',
        monthlyBudget: budgetVal,
        currency: '₹',
        phone: phone || '+91 98765 43210',
        savedAddresses: [],
        createdAt: new Date()
      };
      mockUsers.push(newUser);

      const token = generateToken(newUser._id);
      return res.status(201).json({
        success: true,
        token,
        user: {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          monthlyBudget: newUser.monthlyBudget,
          currency: newUser.currency,
          phone: newUser.phone,
          savedAddresses: newUser.savedAddresses
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password'
      });
    }

    let user;
    let isMatch = false;

    if (getDBStatus()) {
      user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (user) {
        isMatch = await user.matchPassword(password);
      }
    } else {
      user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (user) {
        isMatch = bcrypt.compareSync(password, user.password);
      }
    }

    if (!user || !isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials'
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        monthlyBudget: user.monthlyBudget,
        currency: user.currency || '₹',
        phone: user.phone,
        savedAddresses: user.savedAddresses || []
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
export const getMe = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, monthlyBudget, currency, savedAddresses, preferences } = req.body;

    if (getDBStatus()) {
      const user = await User.findById(req.user._id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      if (name) user.name = name;
      if (phone) user.phone = phone;
      if (monthlyBudget) user.monthlyBudget = Number(monthlyBudget);
      if (currency) user.currency = currency;
      if (savedAddresses) user.savedAddresses = savedAddresses;
      if (preferences) user.preferences = { ...user.preferences, ...preferences };

      await user.save();

      // If budget updated, update current month Budget doc
      if (monthlyBudget) {
        const currentMonth = new Date().toISOString().slice(0, 7);
        await Budget.findOneAndUpdate(
          { userId: user._id, month: currentMonth },
          { $set: { budgetAmount: Number(monthlyBudget) } },
          { upsert: true }
        );
      }

      return res.json({
        success: true,
        message: 'Profile updated successfully',
        user
      });
    } else {
      const userIndex = mockUsers.findIndex(u => u._id.toString() === req.user._id.toString());
      if (userIndex === -1) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      const u = mockUsers[userIndex];
      if (name) u.name = name;
      if (phone) u.phone = phone;
      if (monthlyBudget) u.monthlyBudget = Number(monthlyBudget);
      if (currency) u.currency = currency;
      if (savedAddresses) u.savedAddresses = savedAddresses;
      if (preferences) u.preferences = { ...u.preferences, ...preferences };

      return res.json({
        success: true,
        message: 'Profile updated successfully',
        user: u
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Forgot password request
// @route   POST /api/auth/forgot-password
export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: 'Please provide an email address' });
  }

  // Simulated email dispatch
  res.json({
    success: true,
    message: `Password reset instructions have been dispatched to ${email}. (Demo mode: Use password 'user123' for user or 'admin123' for admin).`
  });
};
