import express from 'express';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import { uploadImageHandler } from '../controllers/uploadController.js';

const router = express.Router();

router.post('/', requireAuth, requireAdmin, uploadImage, uploadImageHandler);

export default router;
