import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';

// Import routes
import apiRoutes from './routes';

// Import middleware
import { globalErrorHandler } from './middleware/errorMiddleware';
import { initializeRedis } from './middleware/cacheMiddleware';
import { httpLogger, apiLogger, logger } from './middleware/loggingMiddleware';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS Configuration
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-API-Key']
}));

// Body Parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression
app.use(compression());

// Logging Middleware
app.use(httpLogger);  // HTTP request logging
app.use(apiLogger);   // API structured logging

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection
const connectDatabase = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ayonton-systems';
    
    await mongoose.connect(mongoUri);
    
    logger.info('✅ MongoDB connected successfully'); // FIXED: Using logger
  } catch (error: any) {
    logger.error('❌ MongoDB connection error:', error); // FIXED: Using logger
    process.exit(1);
  }
};

// Initialize Redis
initializeRedis().then(() => {
  logger.info('✅ Cache system initialized'); // FIXED: Using logger
}).catch((error: any) => {
  logger.warn('⚠️ Redis initialization failed:', error); // FIXED: Using logger
});

// API Routes
app.use('/api/v1', apiRoutes);

// Health check endpoint
app.get('/health', (_req, res) => {
  const healthCheck = {
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    environment: process.env.NODE_ENV || 'development'
  };
  
  res.status(200).json(healthCheck);
});

// Global Error Handler
app.use(globalErrorHandler);

// Start server
const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();
    
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`); // FIXED: Using logger
      logger.info(`📊 Environment: ${process.env.NODE_ENV || 'development'}`); // FIXED: Using logger
      logger.info(`🌐 Client URL: ${process.env.CLIENT_URL || 'http://localhost:3000'}`); // FIXED: Using logger
    });
  } catch (error: any) {
    logger.error('❌ Failed to start server:', error); // FIXED: Using logger
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  logger.error('UNHANDLED REJECTION! 💥 Shutting down...', err); // FIXED: Using logger
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  logger.error('UNCAUGHT EXCEPTION! 💥 Shutting down...', err); // FIXED: Using logger
  process.exit(1);
});

// Graceful shutdown
const gracefulShutdown = async (signal: string) => {
  logger.info(`👋 ${signal} received. Shutting down gracefully...`); // FIXED: Using logger
  
  try {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed'); // FIXED: Using logger
    process.exit(0);
  } catch (error: any) {
    logger.error('Error closing MongoDB connection:', error); // FIXED: Using logger
    process.exit(1);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

startServer();

export default app;