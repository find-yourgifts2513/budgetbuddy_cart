import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const addressSchema = new mongoose.Schema({
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  postalCode: { type: String, required: true },
  country: { type: String, default: 'India' },
  isDefault: { type: Boolean, default: false }
});

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  monthlyBudget: {
    type: Number,
    default: 15000,
    min: [500, 'Budget must be at least ₹500']
  },
  currency: {
    type: String,
    default: '₹'
  },
  phone: {
    type: String,
    default: '+91 98765 43210'
  },
  savedAddresses: [addressSchema],
  preferences: {
    favoriteCategories: [{ type: String }],
    priceSensitivity: { type: String, enum: ['high', 'medium', 'low'], default: 'high' },
    budgetAlertThreshold: { type: Number, default: 70 }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password prior to save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
