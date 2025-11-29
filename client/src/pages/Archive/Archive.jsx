import React, { useContext, useEffect, useState } from 'react';
import { SessionContext } from '../../Context/SessionContext';
import SessionCard from '../Home/HomeComponents/SessionCard';
import { SpeakerContext } from '../../Context/SpeakerContext';

const Archive = () => {
  const { session: sessions } = useContext(SessionContext);
  const { speaker } = useContext(SpeakerContext);
  const [past, setPast] = useState([]);

  useEffect(() => {
    if (!sessions) return;
    const now = new Date();
    const list = sessions.filter(s => new Date(s.endTime) < now);
    setPast(list);
  }, [sessions]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Archived Sessions</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {past && past.length > 0 ? past.map(s => (
          <SessionCard key={s.id} session={s} speaker={speaker} />
        )) : <p>No archived sessions yet.</p>}
      </div>
    </div>
  );
};

export default Archive;
