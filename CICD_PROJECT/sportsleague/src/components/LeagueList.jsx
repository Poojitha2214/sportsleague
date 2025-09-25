import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'leagues';

export default function LeagueList() {
  const [leagues, setLeagues] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Premier League' },
      { id: 2, name: 'Champions League' }
    ];
  });

  const [name, setName] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leagues));
  }, [leagues]);

  const addLeague = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setLeagues(prev => [...prev, { id: Date.now(), name: trimmed }]);
    setName('');
  };

  const removeLeague = (id) => {
    setLeagues(prev => prev.filter(l => l.id !== id));
  };

  return (
    <div>
      <h2>Leagues</h2>

      <form onSubmit={addLeague} style={{ marginBottom: 12 }}>
        <input
          placeholder="New league name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" style={{ marginLeft: 8 }}>Add</button>
      </form>

      <ul>
        {leagues.map(l => (
          <li key={l.id}>
            <Link to={`/leagues/${l.id}`}>{l.name}</Link>
            <button onClick={() => removeLeague(l.id)} style={{ marginLeft: 8 }}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}