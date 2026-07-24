import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import * as accountController from '@/controllers/accountController';

const router = Router();

router.use(authMiddleware);

router.get('/:entityId/accounts', accountController.getAccounts);
router.post('/:entityId/accounts', accountController.createAccount);
router.get('/:entityId/accounts/:accountId', accountController.getAccount);

export default router;
