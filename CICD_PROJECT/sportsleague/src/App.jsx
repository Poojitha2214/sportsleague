import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Leagues from "./pages/Leagues";
import LeagueDetail from "./pages/LeagueDetail";
import Teams from "./pages/Teams";
import Players from "./pages/Players";
import Matches from "./pages/Matches";
import MatchResults from "./pages/MatchResults";
import TicketBooking from "./pages/TicketBooking";
import Standings from "./pages/Standings";
import Notifications from "./pages/Notifications";

import { sampleMatches, sampleTeams, samplePlayers } from "./services/data";

function App() {
  const [matches, setMatches] = useState(sampleMatches);
  const [teams, setTeams] = useState(sampleTeams);
  const [players, setPlayers] = useState(samplePlayers);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("matches");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setMatches(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("matches", JSON.stringify(matches));
  }, [matches]);

  // Add match
  const addMatch = (newMatch) => setMatches((prev) => [...prev, newMatch]);

  // Update match results
  const updateMatchResults = (id, scores) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...scores } : m))
    );
  };

  // Update notifications
  const addNotification = (note) =>
    setNotifications((prev) => [...prev, note]);

  return (
    <div className="center-content">
    <header style={{
  textAlign: 'center',
  marginTop: '30px',
  fontWeight: 'bold',
  fontSize: '2.1rem',
  letterSpacing: '-1px',
  color: "#fff",
  textShadow: "0 2px 8px #000b"
}}>
  Sports League Management System
</header>
<nav style={{ marginBottom: 16 }}>
        <Link to="/">Home</Link> | <Link to="/leagues">Leagues</Link> |{" "}
        <Link to="/teams">Teams</Link> | <Link to="/players">Players</Link> |{" "}
        <Link to="/matches">Matches</Link> |{" "}
        <Link to="/results">MatchResults</Link> |{" "}
        <Link to="/standings">Standings</Link> |{" "}
        <Link to="/notifications">Notifications</Link> |{" "}
        <Link to="/tickets">TicketBooking</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leagues" element={<Leagues />} />
        <Route path="/leagues/:id" element={<LeagueDetail />} />
        <Route path="/teams" element={<Teams teams={teams} />} />
        <Route path="/players" element={<Players players={players} />} />
        <Route
          path="/matches"
          element={<Matches matches={matches} addMatch={addMatch} />}
        />
        <Route
          path="/results"
          element={
            <MatchResults
              matches={matches}
              onUpdateResult={updateMatchResults}
              addNotification={addNotification}
            />
          }
        />
        <Route path="/standings" element={<Standings matches={matches} />} />
        <Route
          path="/notifications"
          element={<Notifications notifications={notifications} />}
        />
        <Route path="/tickets" element={<TicketBooking match={matches[0]} />} />
      </Routes>
    </div>
  );
}

export default App;