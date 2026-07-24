import 'reflect-metadata';
import 'express-async-errors';
import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AppDataSource } from '@/data-source';
import { errorHandler } from '@/middleware/errorHandler';
import { logger } from '@/utils/logger';
import authRoutes from '@/routes/auth';
import entityRoutes from '@/routes/entities';
import accountRoutes from '@/routes/accounts';
import transactionRoutes from '@/routes/transactions';
import reportRoutes from '@/routes/reports';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/entities', entityRoutes);
app.use('/api/entities', accountRoutes);
app.use('/api/entities', transactionRoutes);
app.use('/api/entities', reportRoutes);

// Error handling
app.use(errorHandler);

// Initialize database and start server
const startServer = async () => {
  try {
    await AppDataSource.initialize();
    logger.info('Database connected successfully');

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
