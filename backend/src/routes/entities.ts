import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import * as entityController from '@/controllers/entityController';

const router = Router();

router.use(authMiddleware);

router.get('/', entityController.getAll);
router.post('/', entityController.create);
router.get('/:id', entityController.getById);
router.put('/:id', entityController.update);

export default router;
