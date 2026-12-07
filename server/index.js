import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import healthRoutes from './routes/health.js';
import productRoutes from './routes/products.js';
import userRoutes from './routes/users.js';
import orderRoutes from './routes/orders.js';
import messageRoutes from './routes/messages.js';
import authRoutes from './routes/auth.js';
import chatRoutes from './routes/chat.js';
import { autoSeedDatabase } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load server/.env locally if present (Vercel injects env vars directly into process.env)
dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

let dbConnectPromise = null;
let seededThisInstance = false;

export async function connectToMongoDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || uri.includes('<username>')) {
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (!dbConnectPromise) {
    dbConnectPromise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 8000 })
      .then(async () => {
        console.log(`🟢 [MongoDB Atlas] Successfully connected to cloud database: ${mongoose.connection.name}!`);
        if (!seededThisInstance) {
          seededThisInstance = true;
          await autoSeedDatabase();
        }
        return true;
      })
      .catch((err) => {
        console.error(`❌ [MongoDB Atlas] Connection Error:`, err.message);
        dbConnectPromise = null;
        return false;
      });
  }

  return dbConnectPromise;
}

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Ensure MongoDB connection before handling API requests (essential for Vercel serverless)
app.use(async (req, res, next) => {
  if (req.path.startsWith('/api')) {
    await connectToMongoDB();
  }
  next();
});

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

// Root API status endpoint
app.get('/api', (req, res) => {
  res.json({
    app: 'SwapLoop — University Student Buy & Sell Marketplace Backend API',
    status: 'online',
    mongoConnected: mongoose.connection.readyState === 1,
    endpoints: [
      '/api/health',
      '/api/products',
      '/api/users',
      '/api/orders',
      '/api/messages',
      '/api/auth',
      '/api/chat'
    ]
  });
});

app.get('/', (req, res) => {
  res.json({
    app: 'SwapLoop — University Student Buy & Sell Marketplace Backend API',
    status: 'online',
    mongoConnected: mongoose.connection.readyState === 1,
    endpoints: [
      '/api/health',
      '/api/products',
      '/api/users',
      '/api/orders',
      '/api/messages',
      '/api/auth',
      '/api/chat'
    ]
  });
});

// Start local Express server only outside Vercel serverless runtime
if (!process.env.VERCEL) {
  app.listen(PORT, async () => {
    console.log(`\n======================================================`);
    console.log(`🚀 SwapLoop API Server running on: http://localhost:${PORT}`);
    console.log(`======================================================`);

    const uri = process.env.MONGODB_URI?.trim();
    if (!uri || uri.includes('<username>')) {
      console.log(`\n⚠️  [MongoDB Atlas Status] No MongoDB URI provided yet.`);
    } else {
      console.log(`⏳ Connecting to MongoDB Atlas...`);
      await connectToMongoDB();
    }
  });
}

export default app;
