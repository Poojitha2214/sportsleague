import { useState } from 'react';

export default function MatchScheduler({ onAdd }) {
  const [home, setHome] = useState('');
  const [away, setAway] = useState('');
  const [dateTime, setDateTime] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!home.trim() || !away.trim() || !dateTime) return;
    onAdd({ id: Date.now(), home, away, dateTime });
    setHome('');
    setAway('');
    setDateTime('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input placeholder="Home Team" value={home} onChange={e => setHome(e.target.value)} />
      <input placeholder="Away Team" value={away} onChange={e => setAway(e.target.value)} />
      <input type="datetime-local" value={dateTime} onChange={e => setDateTime(e.target.value)} />
      <button type="submit">Schedule Match</button>
    </form>
  );
}