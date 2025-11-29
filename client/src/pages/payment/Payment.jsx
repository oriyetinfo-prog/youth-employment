import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Payment = () => {
  const { sessionId, email } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const startCheckout = async () => {
      try {
        const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:3000';
        const res = await axios.post(`${apiBase}/api/payments/create-checkout`, {
          sessionId,
          email
        });

        const { checkoutUrl } = res.data;
        if (checkoutUrl) {
          // redirect to gateway
          window.location.href = checkoutUrl;
        } else {
          alert('Checkout URL not received');
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.error || 'Failed to create checkout');
        setLoading(false);
      }
    };

    startCheckout();
  }, [sessionId, email, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Redirecting to payment...</h2>
        <p className="mt-4">Please wait — you will be redirected to the payment gateway.</p>
      </div>
    </div>
  );
};

export default Payment;
