import mongoose from 'mongoose';

const userActivitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  eventType: {
    type: String,
    enum: ['VIEW_PRODUCT', 'ADD_TO_CART', 'ADD_TO_WISHLIST', 'SEARCH', 'PURCHASE', 'BUDGET_SWAP'],
    required: true
  },
  productId: { type: Number },
  productTitle: { type: String },
  category: { type: String },
  price: { type: Number },
  metadata: { type: mongoose.Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now }
});

const UserActivity = mongoose.models.UserActivity || mongoose.model('UserActivity', userActivitySchema);
export default UserActivity;
