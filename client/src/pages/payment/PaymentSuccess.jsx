import React, { useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const PaymentSuccess = () => {
  const [status, setStatus] = useState('Ready to verify payment');
  const [searchParams] = useSearchParams();
  const [serverResponse, setServerResponse] = useState(null);
  const [txIdInput, setTxIdInput] = useState('');

  const verify = async (transactionIdToSend = null) => {
    const registrationId = searchParams.get('registrationId');
    setStatus('Verifying...');
    try {
      const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:3000';
      const res = await axios.get(`${apiBase}/api/payments/verify`, {
        params: { registrationId, transactionId: transactionIdToSend }
      });
      setServerResponse(res.data);
      if (res.data.success) {
        setStatus('Payment successful! Your registration is confirmed.');
      } else {
        setStatus(res.data.message || 'Payment verification incomplete.');
      }
    } catch (err) {
      console.error(err);
      setServerResponse(err.response?.data || { error: err.message });
      setStatus('Verification failed. See details below.');
    }
  };

  // Auto-run verification once on first mount (may not include transactionId)
  React.useEffect(() => {
    const registrationId = searchParams.get('registrationId');
    if (registrationId) verify(searchParams.get('transactionId'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-2xl w-full p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold">Payment Status</h2>
        <p className="mt-4">{status}</p>

        <div className="mt-6">
          <label className="block text-sm font-medium">If the gateway didn't return a transaction id, enter it here to record payment:</label>
          <div className="flex gap-2 mt-2">
            <input value={txIdInput} onChange={(e) => setTxIdInput(e.target.value)} className="flex-1 px-3 py-2 border rounded" placeholder="Transaction ID" />
            <button onClick={() => verify(txIdInput)} className="px-4 py-2 bg-green-600 text-white rounded">Verify</button>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold">Server Response (debug)</h3>
          <pre className="mt-2 p-3 bg-gray-100 rounded text-sm overflow-auto">{JSON.stringify(serverResponse, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
