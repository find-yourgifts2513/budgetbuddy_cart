import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: true
  },
  originalPriceUSD: {
    type: Number
  },
  mrp: {
    type: Number // Maximum Retail Price (shows discount)
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  rating: {
    rate: { type: Number, default: 4.2 },
    count: { type: Number, default: 120 }
  },
  stock: {
    type: Number,
    default: 50
  },
  isBestValue: {
    type: Boolean,
    default: false
  },
  isBudgetFriendly: {
    type: Boolean,
    default: false
  },
  savingsPercentage: {
    type: Number,
    default: 15
  },
  alternativeFor: [{
    type: Number // IDs of more expensive items this can replace
  }],
  aiTags: [{
    type: String
  }],
  features: [{
    type: String
  }]
}, {
  timestamps: true
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
export default Product;
