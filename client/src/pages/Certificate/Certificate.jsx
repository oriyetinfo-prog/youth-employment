import { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { SessionContext } from '../../Context/SessionContext';
import { SpeakerContext } from '../../Context/SpeakerContext';

export default function Certificate() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [searchParams] = useSearchParams();
  const { session: sessions } = useContext(SessionContext);
  const { speaker: speakers } = useContext(SpeakerContext);

  const studentName = searchParams.get('name') || 'Participant';
  const sessionId = searchParams.get('sessionId');

  const [sessionObj, setSessionObj] = useState(null);

  useEffect(() => {
    if (sessionId && sessions && sessions.length > 0) {
      const found = sessions.find(s => String(s.id) === String(sessionId));
      if (found) setSessionObj(found);
    }
  }, [sessionId, sessions]);

  const handleDownloadPDF = async () => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const courseName = sessionObj?.name || searchParams.get('course') || 'Course Name';
      const completionDate = sessionObj ? new Date(sessionObj.endTime).toLocaleDateString() : (searchParams.get('date') || new Date().toLocaleDateString());

      const payload = {
        studentName,
        courseName,
        completionDate,
        sessionId: sessionObj?.id || undefined,
      };

      const gen = await axios.post(`${import.meta.env.VITE_SERVER}/api/certificate/generate-puppeteer`, payload);
      if (!gen.data.success || !gen.data.fileName) throw new Error(gen.data.message || 'Generation failed');

      const download = await axios.get(`${import.meta.env.VITE_SERVER}/api/certificate/download/${gen.data.fileName}`, { responseType: 'blob' });
      const blob = new Blob([download.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Certificate_${studentName.replace(/\s+/g,'_')}_${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || 'Failed to generate PDF');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-4xl aspect-[1.414/1] shadow-2xl overflow-hidden">
        {/* Green vertical stripe */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-b from-green-800 to-green-900">
          {/* Star badge */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
            <div className="relative w-32 h-32">
              {/* Star shape */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon 
                  points="50,5 61,35 92,35 67,55 78,85 50,65 22,85 33,55 8,35 39,35" 
                  fill="#1e5a3a"
                  stroke="#d4af37"
                  strokeWidth="2"
                />
              </svg>
              {/* Logo in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-green-800 rounded-full w-16 h-16 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">RIVET</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 p-16 pr-48">
          {/* Header */}
          <h1 className="text-5xl font-serif text-green-900 mb-12 tracking-wide">
            CERTIFICATE OF COMPLETION
          </h1>

          {/* Body text */}
          <p className="text-xl text-gray-700 mb-8 tracking-wide">
            THIS IS TO CERTIFY THAT
          </p>

          {/* Name */}
          <div className="mb-8">
            <h2 className="text-6xl font-['Dancing_Script',cursive] text-green-900 mb-2">
              Samia Malik
            </h2>
            <div className="h-0.5 bg-gray-300 w-full"></div>
          </div>

          {/* Course details */}
          <p className="text-lg text-gray-700 leading-relaxed mb-16">
            has successfully completed <span className="font-bold text-green-900">Sensing the Unsensed: Digital Twins and AI in Shaping Our Future</span> course on the 8th November, 2025.
          </p>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8">
            {/* Left signature */}
            <div>
              <p className="text-4xl font-['Dancing_Script',cursive] text-green-900 mb-2">
                Syed
              </p>
              <div className="h-0.5 bg-gray-300 w-48 mb-3"></div>
              <p className="text-sm font-semibold text-gray-800 italic">
                Dr. Syed Bahauddin Alam
              </p>
              <p className="text-xs text-gray-600">Assistant Professor,</p>
              <p className="text-xs text-gray-600">Nuclear, Plasma, and Radiological Engineering</p>
              <p className="text-xs text-gray-600">University of Illinois Urbana-Champaign</p>
            </div>

            {/* Right signature */}
            <div>
              <p className="text-4xl font-['Dancing_Script',cursive] text-green-900 mb-2">
                Rauful
              </p>
              <div className="h-0.5 bg-gray-300 w-48 mb-3"></div>
              <p className="text-sm font-semibold text-gray-800 italic">
                Dr. Rauful Alam
              </p>
              <p className="text-xs text-gray-600">Co-founder, ResearchOrbit</p>
              <p className="text-xs text-gray-600">Staff Scientist,</p>
              <p className="text-xs text-gray-600">Center fo Chemical Biology and Therapeutics,</p>
              <p className="text-xs text-gray-600">University of Chicago, USA</p>
            </div>
          </div>
        </div>

        {/* Download Button */}
        <div className="absolute bottom-8 right-48">
          <button onClick={handleDownloadPDF} disabled={isLoading} className={`px-4 py-2 rounded bg-green-800 text-white ${isLoading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-green-900'}`}>
            {isLoading ? 'Generating...' : 'Download PDF'}
          </button>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-8 left-8 w-20 h-20 border-l-4 border-t-4 border-green-800 opacity-30"></div>
        <div className="absolute bottom-8 left-8 w-20 h-20 border-l-4 border-b-4 border-green-800 opacity-30"></div>
      </div>
    </div>
  );
}