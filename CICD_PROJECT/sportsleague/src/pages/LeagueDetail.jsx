import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const TEAMS_KEY_PREFIX = 'league_teams_';

export default function LeagueDetail() {
  const { id } = useParams();
  const storageKey = `${TEAMS_KEY_PREFIX}${id}`;

  const [teams, setTeams] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [teamName, setTeamName] = useState('');

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(teams));
  }, [teams, storageKey]);

  // Add this effect to listen for storage events (real-time cross-tab sync)
  useEffect(() => {
    function onStorageChanged(event) {
      if (event.key === storageKey) {
        setTeams(event.newValue ? JSON.parse(event.newValue) : []);
      }
    }

    window.addEventListener('storage', onStorageChanged);
    return () => {
      window.removeEventListener('storage', onStorageChanged);
    };
  }, [storageKey]);

  const addTeam = (e) => {
    e.preventDefault();
    const trimmed = teamName.trim();
    if (!trimmed) return;
    setTeams(prev => [...prev, { id: Date.now(), name: trimmed }]);
    setTeamName('');
  };

  const removeTeam = (tid) => {
    setTeams(prev => prev.filter(t => t.id !== tid));
  };

  return (
    <div>
      <h2>League {id} Details</h2>
      <p>Manage teams for this league below.</p>

      <form onSubmit={addTeam} style={{ marginBottom: 12 }}>
        <input
          placeholder="New team name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
        />
        <button type="submit" style={{ marginLeft: 8 }}>Add Team</button>
      </form>

      {teams.length === 0 ? (
        <p>No teams yet. Add the first one.</p>
      ) : (
        <ul>
          {teams.map(t => (
            <li key={t.id}>
              {t.name}
              <button onClick={() => removeTeam(t.id)} style={{ marginLeft: 8 }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <Link to="/leagues">Back to Leagues</Link>
    </div>
  );
}