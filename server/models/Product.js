import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    index: true
  },
  categoryName: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    required: true
  },
  gallery: [{
    type: String
  }],
  ownerId: {
    type: String,
    required: true,
    index: true
  },
  ownerName: {
    type: String,
    required: true
  },
  ownerAvatar: {
    type: String
  },
  ownerCollege: {
    type: String,
    default: 'University Campus'
  },
  location: {
    type: String,
    required: true
  },
  condition: {
    type: String,
    enum: ['Like New', 'Good', 'Fair', 'Used'],
    default: 'Good'
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isSold: {
    type: Boolean,
    default: false
  },
  soldTo: {
    type: String,
    default: null
  },
  soldAt: {
    type: String,
    default: null
  },
  negotiable: {
    type: Boolean,
    default: true
  },
  description: {
    type: String,
    required: true
  },
  specifications: [{
    type: String
  }],
  createdAt: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  }
}, {
  timestamps: true
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
export default Product;
