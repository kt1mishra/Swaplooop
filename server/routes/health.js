import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

router.get('/', (req, res) => {
  const mongoUriConfigured = Boolean(
    process.env.MONGODB_URI &&
    process.env.MONGODB_URI.trim().length > 0 &&
    !process.env.MONGODB_URI.includes('<username>')
  );

  const dbState = mongoose.connection.readyState;
  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  const dbConnected = dbState === 1;

  res.json({
    status: 'ok',
    server: 'SwapLoop API v1.0',
    dbConnected,
    dbState: ['disconnected', 'connected', 'connecting', 'disconnecting'][dbState] || 'unknown',
    mongoUriConfigured,
    databaseName: mongoose.connection.name || (dbConnected ? 'swaploop' : null),
    timestamp: new Date().toISOString()
  });
});

export default router;
