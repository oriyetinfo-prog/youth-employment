import React from 'react';
import { useSearchParams } from 'react-router-dom';

const PaymentFailed = () => {
  const [searchParams] = useSearchParams();
  const registrationId = searchParams.get('registrationId');

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-red-600">Payment Failed</h2>
        <p className="mt-4">Your payment could not be completed.</p>
        {registrationId && <p className="mt-2">Registration: {registrationId}</p>}
      </div>
    </div>
  );
};

export default PaymentFailed;
