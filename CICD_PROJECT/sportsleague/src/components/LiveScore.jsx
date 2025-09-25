import { useState, useEffect } from 'react';

export default function LiveScore({ match, onScoreChange }) {
  const [homeScore, setHomeScore] = useState(match.homeScore || 0);
  const [awayScore, setAwayScore] = useState(match.awayScore || 0);

  // Call parent handler when score changes
  useEffect(() => {
    onScoreChange({ homeScore, awayScore });
  }, [homeScore, awayScore]);

  return (
    <div>
      <h3>Live Score: {match.home} vs {match.away}</h3>
      <input type="number" value={homeScore} onChange={e => setHomeScore(Number(e.target.value))} />
      <input type="number" value={awayScore} onChange={e => setAwayScore(Number(e.target.value))} />
    </div>
  );
}