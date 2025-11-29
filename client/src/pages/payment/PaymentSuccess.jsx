import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';

const PaymentSuccess = () => {
  const [status, setStatus] = useState('Checking payment status...');
  const [serverResponse, setServerResponse] = useState(null);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const registrationId = searchParams.get('registrationId');
  const invoiceId = searchParams.get('invoice_id') || searchParams.get('invoiceId') || searchParams.get('merchant_order_id');

  const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

  const verifyPaymentWithInvoice = async (inv) => {
    setStatus('🔄 Verifying payment with provider...');
    try {
      const res = await axios.post(`${apiBase}/api/payments/verify`, { invoice_id: inv, registrationId });
      setServerResponse(res.data);
      if (res.data.success) {
        setStatus('✅ Payment successful! Your registration is confirmed.');
      } else {
        setStatus('⚠️ Payment not completed yet. Please wait.');
      }
    } catch (err) {
      console.error('verifyPayment error', err);
      setServerResponse(err.response?.data || { error: err.message });
      setStatus('❌ Verification failed. See debug info below.');
    } finally {
      setLoading(false);
    }
  };

  const fetchPaymentStatus = async () => {
    if (!registrationId) {
      setStatus('❌ Error: registrationId missing in URL.');
      setLoading(false);
      return;
    }
    setStatus('🔄 Checking payment status...');
    try {
      const res = await axios.get(`${apiBase}/api/payments/status`, { params: { registrationId } });
      setServerResponse(res.data);
      if (res.data.paymentStatus === 'paid') {
        setStatus('✅ Payment successful! Your registration is confirmed.');
      } else if (res.data.paymentStatus === 'pending') {
        setStatus('⏳ Payment is pending. Please wait for confirmation.');
      } else {
        setStatus('❌ Payment failed or not completed.');
      }
    } catch (err) {
      console.error('fetchPaymentStatus error', err);
      setServerResponse(err.response?.data || { error: err.message });
      setStatus('❌ Could not verify payment. See debug info below.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (invoiceId) verifyPaymentWithInvoice(invoiceId);
    else fetchPaymentStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-2xl w-full p-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Payment Status</h2>

        {/* Status Indicator */}
        <div className="flex items-center justify-center mb-6">
          {loading ? (
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
          ) : status.includes('✅') ? (
            <span className="text-green-600 text-5xl">✔️</span>
          ) : status.includes('❌') ? (
            <span className="text-red-600 text-5xl">❌</span>
          ) : (
            <span className="text-yellow-500 text-5xl">⏳</span>
          )}
        </div>

        <p className="text-center text-gray-700 text-lg mb-4">{status}</p>

        {/* Optional: Retry button for pending/failure */}
        {!loading && (status.includes('❌') || status.includes('⚠️')) && (
          <div className="text-center mb-6">
            <button
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              onClick={() => {
                setLoading(true);
                setStatus('🔄 Re-checking payment...');
                if (invoiceId) verifyPaymentWithInvoice(invoiceId);
                else fetchPaymentStatus();
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Server Response Debug Info */}
        <div className="mt-4">
          <h3 className="font-semibold text-gray-800 mb-2">Server Response (Debug)</h3>
          <pre className="p-3 bg-gray-100 rounded text-sm max-h-60 overflow-auto">
            {serverResponse ? JSON.stringify(serverResponse, null, 2) : 'No response yet.'}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
