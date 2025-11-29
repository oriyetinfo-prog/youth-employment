import React, { useContext, useEffect, useState } from 'react';
import { SessionContext } from '../../Context/SessionContext';
import SessionCard from '../Home/HomeComponents/SessionCard';
import { SpeakerContext } from '../../Context/SpeakerContext';

const SessionsAll = () => {
  const { session: sessions } = useContext(SessionContext);
  const { speaker } = useContext(SpeakerContext);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    if (!sessions) return;
    const now = new Date();
    const list = sessions.filter(s => new Date(s.startTime) > now);
    setUpcoming(list);
  }, [sessions]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">All Upcoming Sessions</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {upcoming && upcoming.length > 0 ? upcoming.map(s => (
          <SessionCard key={s.id} session={s} speaker={speaker} />
        )) : <p>No upcoming sessions available.</p>}
      </div>
    </div>
  );
};

export default SessionsAll;
