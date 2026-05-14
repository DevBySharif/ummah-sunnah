import express from 'express';
import {
  listBlogPosts,
  listBlogPostsAdmin,
  getBlogPost,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from '../controllers/blogController.js';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', listBlogPosts);
router.get('/admin/all', requireAuth, requireAdmin, listBlogPostsAdmin);
router.get('/:slug', getBlogPost);
router.post('/', requireAuth, requireAdmin, createBlogPost);
router.patch('/:id', requireAuth, requireAdmin, updateBlogPost);
router.delete('/:id', requireAuth, requireAdmin, deleteBlogPost);

export default router;
