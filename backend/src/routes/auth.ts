import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import * as authController from '@/controllers/authController';

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);

export default router;
