import { PrismaClient } from '../generated/prisma/index.js';
import { sendDetailsEmail } from '../utils/sendDetailesEmail.js';
const prisma = new PrismaClient();

const UDDOKTA_BASE = process.env.UDDOKTA_SANDBOX_URL || 'https://sandbox.uddoktapay.com';
const UDDOKTA_API_KEY = process.env.UDDOKTA_API_KEY || '982d381360a69d419689740d9f2e26ce36fb7a50';

// Create checkout session with Uddokta (sandbox)
export const createCheckout = async (req, res) => {
    try {
        const { sessionId, email } = req.body;
        if (!sessionId || !email) return res.status(400).json({ error: 'sessionId and email are required' });

        // find session
        const session = await prisma.session.findUnique({ where: { id: Number(sessionId) } });
        if (!session) return res.status(404).json({ error: 'Session not found' });

        // find user
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return res.status(404).json({ error: 'User not found' });

        // find registration
        let registration = await prisma.registration.findFirst({ where: { userId: user.id, sessionId: Number(sessionId) } });
        if (!registration) {
            // create a pending registration if somehow missing
            registration = await prisma.registration.create({ data: { userId: user.id, sessionId: Number(sessionId), paymentStatus: 'pending', amount: 0 } });
        }

        const amount = session.registrationFee || 0;

        // Build payload for Uddokta checkout — adjust fields to match Uddokta API if necessary
        const payload = {
            merchant_order_id: `reg_${registration.id}`,
            amount: amount,
            currency: 'BDT',
            customer: {
                name: user.name || '',
                email: user.email
            },
            return_url: `${process.env.CLIENT_BASE_URL || 'http://localhost:5173'}/payment/success?registrationId=${registration.id}`,
            cancel_url: `${process.env.CLIENT_BASE_URL || 'http://localhost:5173'}/payment/failed?registrationId=${registration.id}`
        };

        // Basic sanity: ensure API key is present
        if (!UDDOKTA_API_KEY) {
            console.error('createCheckout: UDDOKTA_API_KEY not set in env');
            return res.status(500).json({ error: 'Payment provider API key not configured on server' });
        }

        console.log('createCheckout: sending payload to Uddokta', { url: UDDOKTA_BASE, payload: { ...payload, amount } });

        // Call Uddokta checkout API
        const response = await fetch("https://sandbox.uddoktapay.com/api/checkout-v2", {
            method: "POST",
            headers: {
                "RT-UDDOKTAPAY-API-KEY": process.env.UDDOKTA_API_KEY,
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                full_name: user.name,
                email: user.email,
                amount: String(amount),
                metadata: { registrationId: registration.id },
                redirect_url: `${process.env.CLIENT_BASE_URL}/payment/success?registrationId=${registration.id}`,
                cancel_url: `${process.env.CLIENT_BASE_URL}/payment/failed?registrationId=${registration.id}`
            })
        });




        // Log response status
        console.log('createCheckout: uddokta response status', response.status);

        const raw = await response.text();   // ✅ একবারই পড়া হচ্ছে
        console.log("Uddokta RAW Response =>", raw);

        let data;
        try {
            data = JSON.parse(raw);            // ✅ manually JSON parse
        } catch (err) {
            return res.status(500).json({
                error: "Invalid JSON response from Uddokta",
                raw
            });
        }

        console.log("Uddokta Parsed =>", data);


        // NOTE: The exact response shape of Uddokta may differ. Commonly a payment gateway returns a checkout_url or redirect URL.
        // We assume `data.checkout_url` or `data.redirect_url` or `data.url`.
        const checkoutUrl = data.payment_url;

        if (!checkoutUrl) {
            // return full response for debugging
            console.error('createCheckout: no checkout url in Uddokta response', data);
            return res.status(500).json({ error: 'No checkout url returned from Uddokta', uddoktaResponse: data });
        }

        // Optionally update registration amount
        await prisma.registration.update({ where: { id: registration.id }, data: { amount } });

        res.json({ checkoutUrl });
    } catch (error) {
        console.error('createCheckout error:', error);
        res.status(500).json({ error: error.message });
    }
};

// Verify payment and save transaction details
export const verifyPayment = async (req, res) => {
    try {
        const { registrationId, transactionId } = req.query;
        if (!registrationId) return res.status(400).json({ error: 'registrationId is required' });

        const registration = await prisma.registration.findUnique({ where: { id: Number(registrationId) }, include: { session: true, user: true } });
        if (!registration) return res.status(404).json({ error: 'Registration not found' });

        // If transactionId provided, set it. Otherwise, attempt to verify with payment provider.
        if (transactionId) {
            await prisma.registration.update({ where: { id: registration.id }, data: { transactionId, paymentStatus: 'paid', amount: registration.session.registrationFee, paidAt: new Date() } });

            // Send confirmation email with session details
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
                    transactionId
                };

                await sendDetailsEmail(registration.user.email, sessionInfo, registration.user.name || 'Participant');
                console.log('verifyPayment: confirmation email sent to', registration.user.email);
            } catch (emailErr) {
                console.error('verifyPayment: failed to send confirmation email', emailErr);
            }

            return res.json({ success: true, message: 'Payment recorded and email sent (if delivery succeeded)' });
        }

        // TODO: Call Uddokta verify API here using their recommended endpoint and transaction/order id.
        // Example (pseudo):
        // const verifyRes = await fetch(`${UDDOKTA_BASE}/verify`, { headers: { 'x-api-key': UDDOKTA_API_KEY }, body: JSON.stringify({ merchant_order_id: `reg_${registration.id}` }) })
        // const verifyData = await verifyRes.json();
        // if (verifyData.status === 'paid') { ... }

        // For now, respond with registration details so the client can decide next steps
        res.json({ success: false, message: 'No transactionId provided, verify step not implemented', registration });
    } catch (error) {
        console.error('verifyPayment error:', error);
        res.status(500).json({ error: error.message });
    }
};
