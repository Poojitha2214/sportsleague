import React, { useState, useEffect } from "react";

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [homeTeam, setHomeTeam] = useState("");
  const [awayTeam, setAwayTeam] = useState("");
  const [matchDate, setMatchDate] = useState("");
  const [venue, setVenue] = useState(""); // Added venue input
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load matches from backend
  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8080/api/matches")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch matches");
        return res.json();
      })
      .then(setMatches)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Add new match
  async function addMatch(e) {
    e.preventDefault();
    const trimmedHome = homeTeam.trim();
    const trimmedAway = awayTeam.trim();
    const trimmedVenue = venue.trim();
    if (!trimmedHome || !trimmedAway || !matchDate || !trimmedVenue) {
      setError("All fields are required");
      return;
    }
    if (trimmedHome === trimmedAway) {
      setError("Home and Away team must be different");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          homeTeam: trimmedHome, 
          awayTeam: trimmedAway, 
          matchDate: matchDate, 
          venue: trimmedVenue
        }),
      });

      if (!response.ok) {
        const errorMsg = await response.text();
        throw new Error(errorMsg || "Failed to add match");
      }

      const newMatch = await response.json();
      setMatches(prev => [...prev, newMatch]);
      setHomeTeam("");
      setAwayTeam("");
      setMatchDate("");
      setVenue(""); // reset venue
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const scheduledCount = matches.filter(m => !m.completed).length;
  const completedCount = matches.filter(m => m.completed).length;

  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h2 style={styles.title}>Matches</h2>
        <div style={styles.subtitle}>Schedule new matches, mark them complete, and manage your fixture list.</div>

        {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}

        <form onSubmit={addMatch} style={styles.form}>
          <input
            type="text"
            value={homeTeam}
            onChange={e => setHomeTeam(e.target.value)}
            placeholder="Home Team"
            style={styles.input}
            disabled={loading}
          />
          <input
            type="text"
            value={awayTeam}
            onChange={e => setAwayTeam(e.target.value)}
            placeholder="Away Team"
            style={styles.input}
            disabled={loading}
          />
          <input
            type="date"
            value={matchDate}
            onChange={e => setMatchDate(e.target.value)}
            style={styles.input}
            disabled={loading}
          />
          <input
            type="text"
            value={venue}
            onChange={e => setVenue(e.target.value)}
            placeholder="Venue"
            style={styles.input}
            disabled={loading}
          />
          <button type="submit" style={styles.addBtn} disabled={loading}>
            {loading ? "Loading..." : "Schedule Match"}
          </button>
        </form>

        <div style={styles.counters}>
          <span>Scheduled: {scheduledCount}</span> | <span>Completed: {completedCount}</span>
        </div>
      </div>
    </div>
  );
}

const outerStyles = {
  minHeight: "calc(100vh - 110px)",
  width: "100vw",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "transparent",
  paddingTop: "36px"
};

const contentStyles = {
  background: "rgba(24,28,36,0.96)",
  borderRadius: 14,
  boxShadow: "0 10px 32px rgba(0,0,0,0.8)",
  padding: "32px 22px 20px 22px",
  maxWidth: 430,
  width: "95%",
  minWidth: 320,
  color: "#fff",
  textAlign: "center"
};

const styles = {
  title: { fontSize: "1.3rem", fontWeight: 700, marginBottom: 6, letterSpacing: "-0.5px" },
  subtitle: { fontSize: "1.02rem", marginBottom: 18, color: "#b7bac4", fontWeight: 450 },
  form: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    marginBottom: 16,
    flexWrap: "wrap"
  },
  input: {
    padding: "6px 9px",
    borderRadius: 6,
    border: "1px solid #223",
    fontSize: 15,
    minWidth: "100px",
    background: "#181c24",
    color: "#fff"
  },
  addBtn: {
    padding: "6px 16px",
    backgroundColor: "#238636",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontWeight: 600,
    minWidth: "130px",
  },
  counters: {
    color: "#b7bac4",
    fontWeight: 600,
    fontSize: 15,
    marginTop: 6
  }
};
