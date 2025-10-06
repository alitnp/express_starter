import express from 'express';
import taskRoutes from './task.routes.js';
import userRoutes from './user.routes.js';

const router = express.Router();

router.use('/users', userRoutes);
router.use('/tasks', taskRoutes);

export default router;
