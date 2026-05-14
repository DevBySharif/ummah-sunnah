import express from 'express';
import { listAllReviews } from '../controllers/reviewController.js';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/admin/all', requireAuth, requireAdmin, listAllReviews);

export default router;
