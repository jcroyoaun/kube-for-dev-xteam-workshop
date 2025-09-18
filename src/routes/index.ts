import { Router } from 'express';
import userRoutes from './user.routes';
import { systemController } from '../controllers/system.controller';

const router = Router();

// System routes (directly under /v1)
router.get('/info', systemController.getInfo);
router.get('/healthcheck', systemController.getHealthCheck);
router.get('/crash', systemController.triggerCrash);

// User routes under /v1/users
router.use('/users', userRoutes);

export default router;