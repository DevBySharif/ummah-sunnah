import express from 'express';
import { createOrder, listOrders, getOrder, updateOrderStatus } from '../controllers/orderController.js';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', requireAuth, createOrder);
router.get('/', requireAuth, listOrders);
router.get('/:id', requireAuth, getOrder);
router.patch('/:id', requireAuth, requireAdmin, updateOrderStatus);

export default router;
