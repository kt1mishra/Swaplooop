import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  password: {
    type: String
  },
  phone: {
    type: String,
    unique: true,
    sparse: true
  },
  avatar: {
    type: String
  },
  role: {
    type: String,
    default: 'Campus Student'
  },
  college: {
    type: String,
    default: 'University Campus'
  },
  rating: {
    type: Number,
    default: 5.0
  },
  reviewsCount: {
    type: Number,
    default: 0
  },
  completedSales: {
    type: Number,
    default: 0
  },
  totalSalesValue: {
    type: Number,
    default: 0
  },
  joinedDate: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  },
  verifiedStudent: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
