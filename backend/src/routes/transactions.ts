import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import * as transactionController from '@/controllers/transactionController';

const router = Router();

router.use(authMiddleware);

router.get('/:entityId/transactions', transactionController.getTransactions);
router.post('/:entityId/transactions', transactionController.createTransaction);
router.get('/:entityId/transactions/:transactionId', transactionController.getTransaction);

export default router;
