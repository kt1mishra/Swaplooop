import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  buyerId: {
    type: String,
    required: true,
    index: true
  },
  buyerName: {
    type: String,
    required: true
  },
  buyerEmail: {
    type: String
  },
  buyerPhone: {
    type: String
  },
  sellerId: {
    type: String,
    required: true,
    index: true
  },
  sellerName: {
    type: String,
    required: true
  },
  sellerCollege: {
    type: String
  },
  productId: {
    type: String,
    required: true
  },
  productTitle: {
    type: String,
    required: true
  },
  productImage: {
    type: String
  },
  price: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Confirmed'
  },
  paymentMethod: {
    type: String,
    default: 'In-person Cash / UPI at Handover'
  },
  pickupLocation: {
    type: String,
    default: 'Campus Library / Student Center'
  },
  notes: {
    type: String
  },
  createdAt: {
    type: String,
    default: () => new Date().toISOString()
  }
}, {
  timestamps: true
});

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
export default Order;
