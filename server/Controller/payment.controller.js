// paymentController.js
import axios from 'axios';
import { PrismaClient } from '../generated/prisma/index.js';
import { sendDetailsEmail } from '../utils/sendDetailesEmail.js';

const prisma = new PrismaClient();

// Env vars
const UDDOKTA_BASE = process.env.UDDOKTA_SANDBOX_URL || 'https://sandbox.uddoktapay.com';
const UDDOKTA_API_KEY = process.env.UDDOKTA_API_KEY;
const CLIENT_BASE_URL = process.env.CLIENT_BASE_URL || 'http://localhost:5173';

// -------------------
// Helper Functions
// -------------------
const formatAmount = (amount) => Number(parseFloat(amount).toFixed(2));

const findOrCreateRegistration = async (userId, sessionId) => {
  let registration = await prisma.registration.findFirst({
    where: { userId, sessionId: Number(sessionId) },
  });

  if (!registration) {
    registration = await prisma.registration.create({
      data: { userId, sessionId: Number(sessionId), paymentStatus: 'pending', amount: 0 },
    });
  }

  return registration;
};

const sendConfirmationEmail = async (registration) => {
  try {
    const sessionInfo = {
      name: registration.session.name,
      tagline: registration.session.tagline || '',
      category: registration.session.category,
      startTime: registration.session.startTime,
      endTime: registration.session.endTime,
      platform: registration.session.platform,
      meetingLink: registration.session.meetingLink || '',
      amount: registration.session.registrationFee,
      transactionId: registration.transactionId,
    };

    await sendDetailsEmail(registration.user.email, sessionInfo, registration.user.name || 'Participant');
    console.log('Confirmation email sent to', registration.user.email);
  } catch (err) {
    console.error('Failed to send confirmation email', err);
  }
};

// -------------------
// Create Checkout
// -------------------
export const createCheckout = async (req, res) => {
  try {
    const { sessionId, email } = req.body;
    if (!sessionId || !email) return res.status(400).json({ error: 'sessionId and email are required' });
    if (!UDDOKTA_API_KEY) return res.status(500).json({ error: 'Payment provider API key not configured' });

    // Fetch session & user
    const session = await prisma.session.findUnique({ where: { id: Number(sessionId) } });
    if (!session) return res.status(404).json({ error: 'Session not found' });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const registration = await findOrCreateRegistration(user.id, sessionId);
    const amount = session.registrationFee || 0;

    const payload = {
      full_name: user.name || '',
      email: user.email,
      amount: String(amount),
      metadata: { registrationId: registration.id },
      redirect_url: `${CLIENT_BASE_URL}/payment/success?registrationId=${registration.id}&merchant_order_id=reg_${registration.id}`,
      cancel_url: `${CLIENT_BASE_URL}/payment/failed?registrationId=${registration.id}&merchant_order_id=reg_${registration.id}`,
      webhook_url: `${process.env.SERVER_BASE_URL || 'http://localhost:3000'}/api/payments/webhook`, // server public URL
    };

    const response = await axios.post(`${UDDOKTA_BASE}/api/checkout-v2`, payload, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'RT-UDDOKTAPAY-API-KEY': UDDOKTA_API_KEY,
      },
    });

    const data = response.data;
    if (!data.payment_url) return res.status(500).json({ error: 'No checkout URL received', uddoktaResponse: data });

    // Update registration amount
    await prisma.registration.update({ where: { id: registration.id }, data: { amount } });
    res.json({ checkoutUrl: data.payment_url });
  } catch (err) {
    console.error('createCheckout error:', err);
    res.status(500).json({ error: err.message });
  }
};

// -------------------
// Verify Payment (optional, server-side)
// -------------------
export const verifyPayment = async (req, res) => {
  try {
    const { invoice_id, registrationId } = req.body;

    if (!invoice_id) return res.status(400).json({ error: 'invoice_id required for verification' });

    const response = await axios.post(
      `${UDDOKTA_BASE}/api/verify-payment`,
      { invoice_id },
      {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'RT-UDDOKTAPAY-API-KEY': UDDOKTA_API_KEY,
        },
      }
    );

    const verifyData = response.data;

    if (!verifyData.status || String(verifyData.status).toLowerCase() !== 'completed') {
      return res.json({ success: false, message: 'Payment not completed', provider: verifyData });
    }

    const regId = registrationId || verifyData.metadata?.registrationId;
    if (!regId) return res.status(400).json({ error: 'Cannot determine registration id', provider: verifyData });

    const registration = await prisma.registration.findUnique({
      where: { id: Number(regId) },
      include: { session: true, user: true },
    });
    if (!registration) return res.status(404).json({ error: 'Registration not found' });

    const transactionId = verifyData.transaction_id || invoice_id;
    const chargedAmount = verifyData.charged_amount || verifyData.amount || registration.session.registrationFee;

    await prisma.registration.update({
      where: { id: registration.id },
      data: { transactionId, paymentStatus: 'paid', amount: formatAmount(chargedAmount), paidAt: new Date() },
    });

    await sendConfirmationEmail(registration);
    res.json({ success: true, message: 'Payment verified and recorded', provider: verifyData });
  } catch (err) {
    console.error('verifyPayment error:', err);
    res.status(500).json({ error: err.message });
  }
};

// -------------------
// Webhook Handler
// -------------------
export const handleWebhook = async (req, res) => {
  try {
    const headerApi = req.headers['rt-uddoktapay-api-key'];
    if (headerApi !== UDDOKTA_API_KEY) return res.status(401).send('Unauthorized Action');

    const payload = req.body;

    console.log('Webhook Received:', payload);

    const registrationId = payload.metadata?.registrationId;
    const txnId = payload.transaction_id || payload.txn_id || payload.payment_id;
    const status = payload.status || payload.event;

    if (!registrationId) return res.status(400).json({ error: 'registrationId missing in webhook payload' });
    if (!['paid', 'success', 'completed', 'succeeded'].includes(String(status).toLowerCase()))
      return res.status(200).json({ received: true, message: 'Payment not in paid state' });

    const registration = await prisma.registration.update({
      where: { id: Number(registrationId) },
      data: { transactionId: txnId, paymentStatus: 'paid', paidAt: new Date() },
      include: { user: true, session: true },
    });

    await sendConfirmationEmail(registration);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('handleWebhook error:', err);
    res.status(500).json({ error: err.message });
  }
};
