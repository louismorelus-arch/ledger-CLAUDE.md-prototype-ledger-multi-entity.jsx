import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import * as reportController from '@/controllers/reportController';

const router = Router();

router.use(authMiddleware);

router.get('/:entityId/reports/trial-balance', reportController.getTrialBalance);
router.get('/:entityId/reports/account-balance', reportController.getAccountBalance);

export default router;
