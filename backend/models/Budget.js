import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['INFO', 'WARNING_70', 'ALERT_90', 'EXCEEDED_100', 'SAVINGS_TIP'],
    required: true
  },
  threshold: { type: Number },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now },
  read: { type: Boolean, default: false }
});

const categorySpendingSchema = new mongoose.Schema({
  category: { type: String, required: true },
  amount: { type: Number, default: 0 },
  percentage: { type: Number, default: 0 },
  itemCount: { type: Number, default: 0 }
});

const budgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  month: {
    type: String, // Format: 'YYYY-MM', e.g., '2026-11'
    required: true
  },
  budgetAmount: {
    type: Number,
    required: true,
    default: 15000
  },
  currentSpent: {
    type: Number,
    default: 0
  },
  savingsGenerated: {
    type: Number,
    default: 0
  },
  categorySpending: [categorySpendingSchema],
  alerts: [alertSchema]
}, {
  timestamps: true
});

budgetSchema.index({ userId: 1, month: 1 }, { unique: true });

const Budget = mongoose.models.Budget || mongoose.model('Budget', budgetSchema);
export default Budget;
