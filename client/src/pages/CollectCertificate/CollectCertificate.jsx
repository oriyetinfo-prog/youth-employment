import React, { useState } from 'react';
import axios from 'axios';

export default function CollectCertificate() {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState(1); // 1: enter email, 2: enter code, 3: show sessions
  const [message, setMessage] = useState(null);
  const [code, setCode] = useState('');
  const [sessions, setSessions] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const sendCode = async () => {
    setIsLoading(true);
    setMessage(null);
    try {
      const res = await axios.post(`${import.meta.env.VITE_SERVER}/api/certificate/send-code`, { email });
      setMessage(res.data.message || 'Code sent');
      setStep(2);
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'Failed to send code');
    } finally { setIsLoading(false); }
  };

  const verify = async () => {
    setIsLoading(true);
    setMessage(null);
    try {
      const res = await axios.post(`${import.meta.env.VITE_SERVER}/api/certificate/verify-code`, { email, code });
      if (res.data.success) {
        setSessions(res.data.sessions || []);
        setUser(res.data.user || null);
        setStep(3);
      } else {
        setMessage(res.data.message || 'Verification failed');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'Verification failed');
    } finally { setIsLoading(false); }
  };

  const getCertificate = async (s) => {
    setIsLoading(true);
    setMessage(null);
    try {
      const studentName = user?.name || email.split('@')[0];
      const courseName = s.sessionName;
      const completionDate = new Date(s.endTime).toLocaleDateString();
      // Request generation via server-side renderer (returns PDF directly)
      const download = await axios.post(
        `${import.meta.env.VITE_SERVER}/api/certificate/generate`,
        {
          studentName,
          courseName,
          completionDate,
          userId: user?.id,
          issuer1_name: s.speaker?.name || '',
          issuer1_title: s.speaker?.designation || '',
          issuer1_org: s.speaker?.organization || '',
          issuer2_name: 'ORIYET',
          issuer2_title: '',
          issuer2_org: ''
        },
        { responseType: 'blob' }
      );

      const blob = new Blob([download.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Certificate_${studentName.replace(/\s+/g, '_')}_${s.sessionName.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setMessage('Downloaded');
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'Failed');
    } finally { setIsLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Collect Your Certificates</h1>

      {step === 1 && (
        <div className="space-y-3">
          <p>Enter your email to receive a verification code.</p>
          <input className="w-full p-2 border rounded" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
          <div className="flex gap-2">
            <button onClick={sendCode} className="px-4 py-2 bg-indigo-600 text-white rounded">Send Code</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <p>Enter verification code sent to your email.</p>
          <input className="w-full p-2 border rounded" value={code} onChange={e=>setCode(e.target.value)} placeholder="123456" />
          <div className="flex gap-2">
            <button onClick={verify} className="px-4 py-2 bg-green-600 text-white rounded">Verify</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-semibold">Completed Sessions</h2>
          {sessions.length === 0 && <p>No completed sessions found for this email.</p>}
          <div className="grid gap-3">
            {sessions.map(s => (
              <div key={s.sessionId} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-bold">{s.serial}. {s.sessionName}</div>
                  <div className="text-xs text-slate-600">Speaker: {s.speaker?.name || 'TBA'}</div>
                </div>
                <div>
                  <button onClick={()=>getCertificate(s)} className="px-3 py-1 bg-emerald-600 text-white rounded">Get your certificate</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {message && <div className="mt-4 text-sm text-slate-700">{message}</div>}
    </div>
  );
}
