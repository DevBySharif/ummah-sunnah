import express from 'express';
import { getUsers } from '../controllers/userController.js';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', requireAuth, requireAdmin, getUsers);

export default router;
