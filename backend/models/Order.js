import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: { type: Number, required: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true }
});

const trackingStepSchema = new mongoose.Schema({
  status: { type: String, required: true },
  description: { type: String },
  timestamp: { type: Date, default: Date.now },
  completed: { type: Boolean, default: false }
});

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  shippingAddress: {
    fullName: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String }
  },
  paymentDetails: {
    method: { type: String, enum: ['card', 'upi', 'netbanking', 'cod'], default: 'upi' },
    transactionId: { type: String },
    status: { type: String, enum: ['success', 'pending', 'failed'], default: 'success' },
    paidAt: { type: Date, default: Date.now }
  },
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true, default: 0 },
  savingsAmount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Placed'
  },
  trackingSteps: [trackingStepSchema],
  estimatedDelivery: { type: Date },
  orderDate: { type: Date, default: Date.now }
}, {
  timestamps: true
});

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
export default Order;
