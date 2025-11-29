import express from 'express';
import { createCheckout, verifyPayment } from '../Controller/payment.controller.js';

const router = express.Router();

router.post('/create-checkout', createCheckout);
router.get('/verify', verifyPayment);

export default router;
