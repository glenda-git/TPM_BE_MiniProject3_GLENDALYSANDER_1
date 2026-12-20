import express from 'express';
import categoryRoutes from './categoryRoutes.js';
import itemRoutes from './itemRoutes.js';
import authRoutes from './authRoutes.js';
const router = express.Router();
router.use('/categories', categoryRoutes);
router.use('/items', itemRoutes);
router.use('/auth', authRoutes);
export default router;
