import express from 'express';
import { listProducts, getProduct } from '../controllers/productController.js';
import { listReviews, createReview } from '../controllers/reviewController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', listProducts);
router.get('/:slug', getProduct);
router.get('/:id/reviews', listReviews);
router.post('/:id/reviews', requireAuth, createReview);

export default router;
