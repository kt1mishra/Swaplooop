import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

const router = express.Router();

// GET all orders for user (as buyer or seller)
router.get('/', async (req, res) => {
  try {
    const { buyerId, sellerId, status } = req.query;
    let query = {};

    if (buyerId) query.buyerId = buyerId;
    if (sellerId) query.sellerId = sellerId;
    if (status) query.status = status;

    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders', details: err.message });
  }
});

// POST create an order
router.post('/', async (req, res) => {
  try {
    const orderData = req.body;
    const order = new Order(orderData);
    const saved = await order.save();

    // Optionally mark product as pending or sold
    if (orderData.productId) {
      await Product.findOneAndUpdate(
        { id: orderData.productId },
        { isSold: true, isAvailable: false, soldTo: orderData.buyerName, soldAt: new Date().toISOString() }
      );
    }

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create order', details: err.message });
  }
});

// PATCH update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Order.findOneAndUpdate(
      { id: req.params.id },
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update order status', details: err.message });
  }
});

export default router;
