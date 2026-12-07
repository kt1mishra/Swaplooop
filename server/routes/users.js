import express from 'express';
import User from '../models/User.js';
import { SEED_USERS } from '../seedData.js';

const router = express.Router();

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find({}).sort({ createdAt: 1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users', details: err.message });
  }
});

// GET user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findOne({ id: req.params.id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user', details: err.message });
  }
});

// POST register new demo student user
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, college, role } = req.body;
    const newId = `user_${Date.now()}`;

    const newUser = new User({
      id: newId,
      name,
      email,
      phone: phone || '+91 99000 11223',
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=0d9488`,
      role: role || 'Campus Student',
      college: college || 'University Campus',
      rating: 5.0,
      reviewsCount: 0,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      verifiedStudent: true,
      totalEarnings: 0,
      pendingEarnings: 0
    });

    const saved = await newUser.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create user', details: err.message });
  }
});

// PUT update user profile
router.put('/:id', async (req, res) => {
  try {
    const updated = await User.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update user', details: err.message });
  }
});

// POST seed/reset users
router.post('/seed/reset', async (req, res) => {
  try {
    await User.deleteMany({});
    const inserted = await User.insertMany(SEED_USERS);
    res.json({ message: `Reset and seeded ${inserted.length} users`, users: inserted });
  } catch (err) {
    res.status(500).json({ error: 'Failed to seed users', details: err.message });
  }
});

export default router;
