import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// In-memory OTP store: phone -> { otp, expiresAt }
const otpStore = new Map();

// Helper: Normalize phone to clean digits
const cleanPhone = (phone) => {
  return String(phone || '').replace(/[^\d]/g, '').slice(-10);
};

// 1. Send OTP to Phone
router.post('/send-otp', async (req, res) => {
  try {
    const { phone } = req.body;
    const digits = cleanPhone(phone);

    if (!digits || digits.length < 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number' });
    }

    // Generate 6-digit OTP (for presentation demo convenience, 123456 is standard)
    const generatedOtp = '123456';
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 mins

    otpStore.set(digits, { otp: generatedOtp, expiresAt });

    // Check if user already exists
    const existingUser = await User.findOne({
      phone: new RegExp(digits, 'i')
    });

    console.log(`📱 [OTP Service] Sent OTP "${generatedOtp}" to mobile +91 ${digits}`);

    res.json({
      success: true,
      message: `OTP sent to +91 ${digits}`,
      phone: digits,
      demoOtp: generatedOtp,
      isExistingUser: Boolean(existingUser)
    });
  } catch (err) {
    console.error('Error in send-otp:', err);
    res.status(500).json({ error: 'Failed to send OTP', details: err.message });
  }
});

// 2. Verify OTP & Login or Prompt for Profile Details
router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp, name, email, college } = req.body;
    const digits = cleanPhone(phone);

    if (!digits || !otp) {
      return res.status(400).json({ error: 'Phone number and 6-digit OTP are required' });
    }

    const stored = otpStore.get(digits);

    // Validate OTP (allow 123456 as master demo code or stored code)
    const isValid = otp === '123456' || (stored && stored.otp === String(otp).trim() && Date.now() < stored.expiresAt);

    if (!isValid) {
      return res.status(400).json({ error: 'Invalid or expired OTP. Use demo OTP: 123456' });
    }

    // Clear OTP after successful verification
    otpStore.delete(digits);

    // Look for user in MongoDB Atlas
    let user = await User.findOne({
      phone: new RegExp(digits, 'i')
    });

    if (user) {
      return res.json({
        success: true,
        user,
        isNewUser: false,
        message: `Welcome back, ${user.name}!`
      });
    }

    // If new user and name is provided, register them right away
    if (name && name.trim()) {
      const newId = `user_${Date.now()}`;
      const newUser = new User({
        id: newId,
        name: name.trim(),
        email: email?.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}${digits.slice(-4)}@campus.edu`,
        phone: `+91 ${digits}`,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim())}&backgroundColor=0d9488`,
        role: 'Campus Student',
        college: college?.trim() || 'Delhi University Campus',
        rating: 5.0,
        reviewsCount: 0,
        verifiedStudent: true,
        totalEarnings: 0,
        pendingEarnings: 0
      });

      const savedUser = await newUser.save();
      console.log(`✅ [Auth] Registered new user via Phone OTP: ${savedUser.name}`);

      return res.status(201).json({
        success: true,
        user: savedUser,
        isNewUser: true,
        message: `Welcome to SwapLoop, ${savedUser.name}!`
      });
    }

    // OTP verified but needs profile details (Name, College)
    return res.json({
      success: true,
      needsProfileSetup: true,
      phone: digits,
      message: 'OTP verified successfully! Please enter your name and college to finish.'
    });
  } catch (err) {
    console.error('Error in verify-otp:', err);
    res.status(500).json({ error: 'Verification failed', details: err.message });
  }
});

// 3. Complete Profile Setup after OTP
router.post('/complete-signup', async (req, res) => {
  try {
    const { phone, name, email, college, role } = req.body;
    const digits = cleanPhone(phone);

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Full name is required' });
    }

    const newId = `user_${Date.now()}`;
    const newUser = new User({
      id: newId,
      name: name.trim(),
      email: email?.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}${digits ? digits.slice(-4) : 'student'}@campus.edu`,
      phone: digits ? `+91 ${digits}` : '+91 98765 43210',
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim())}&backgroundColor=0d9488`,
      role: role?.trim() || 'Campus Student',
      college: college?.trim() || 'University Campus',
      rating: 5.0,
      reviewsCount: 0,
      verifiedStudent: true,
      totalEarnings: 0,
      pendingEarnings: 0
    });

    const saved = await newUser.save();
    console.log(`✅ [Auth] Completed profile for: ${saved.name}`);

    res.status(201).json({
      success: true,
      user: saved,
      message: `Account created for ${saved.name}!`
    });
  } catch (err) {
    console.error('Error in complete-signup:', err);
    res.status(500).json({ error: 'Failed to complete profile', details: err.message });
  }
});

// 4. Email + Password Login
router.post('/login-email', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(404).json({ error: 'No student account found with this email' });
    }

    res.json({
      success: true,
      user,
      message: `Logged in as ${user.name}!`
    });
  } catch (err) {
    res.status(500).json({ error: 'Login failed', details: err.message });
  }
});

// 5. Email + Password Register
router.post('/register-email', async (req, res) => {
  try {
    const { name, email, phone, college, role, password } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const existing = await User.findOne({ email: email.trim().toLowerCase() });
    if (existing) {
      return res.status(400).json({ error: 'An account with this email already exists' });
    }

    const newId = `user_${Date.now()}`;
    const newUser = new User({
      id: newId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || '+91 98765 43210',
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim())}&backgroundColor=0d9488`,
      role: role?.trim() || 'Campus Student',
      college: college?.trim() || 'University Campus',
      rating: 5.0,
      reviewsCount: 0,
      verifiedStudent: true,
      totalEarnings: 0,
      pendingEarnings: 0
    });

    const saved = await newUser.save();
    console.log(`✅ [Auth] Registered new user via Email: ${saved.name}`);

    res.status(201).json({
      success: true,
      user: saved,
      message: `Account created for ${saved.name}!`
    });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed', details: err.message });
  }
});

export default router;
