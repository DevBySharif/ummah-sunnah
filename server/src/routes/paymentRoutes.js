import express from 'express';
import {
  initiatePayment,
  handleSslCommerzSuccess,
  handleSslCommerzFail,
  handleSslCommerzCancel,
  handleSslCommerzIPN,
} from '../controllers/paymentController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/sslcommerz', requireAuth, initiatePayment);
router.post('/sslcommerz/success', handleSslCommerzSuccess);
router.post('/sslcommerz/fail', handleSslCommerzFail);
router.post('/sslcommerz/cancel', handleSslCommerzCancel);
router.post('/sslcommerz/ipn', handleSslCommerzIPN);

export default router;
