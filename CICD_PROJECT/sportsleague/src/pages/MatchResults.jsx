import React, { useState, useEffect } from "react";

export default function MatchResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load match results from backend
  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8080/api/results")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch match results");
        return res.json();
      })
      .then(setResults)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Calculate stats
  const totalMatches = results.length;
  const homeWins = results.filter(r => r.homeScore > r.awayScore).length;
  const draws = results.filter(r => r.homeScore === r.awayScore).length;

  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h2 style={styles.title}>Match Results</h2>
        <div style={styles.subtitle}>View completed match scores and status</div>

        {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}

        {loading ? (
          <div>Loading match results...</div>
        ) : (
          <div>
            <ul style={styles.list}>
              {results.map(result => {
                let status, statusColor, statusBg;
                if (result.homeScore === result.awayScore) {
                  status = "Draw";
                  statusColor = "#b1960e";
                  statusBg = "#fffbe6";
                } else {
                  status = "Completed";
                  statusColor = "#238636";
                  statusBg = "#eaffea";
                }
                return (
                  <li key={result.id} style={styles.listItem}>
                    <span style={styles.resultText}>
                      {result.homeTeam} {result.homeScore} - {result.awayScore} {result.awayTeam}
                    </span>
                    <span
                      style={{
                        ...styles.statusBadge,
                        background: statusBg,
                        color: statusColor,
                        marginLeft: 10,
                        marginRight: 4
                      }}
                    >
                      {status}
                    </span>
                    <span style={styles.dateText}>
                      {new Date(result.date).toLocaleDateString()}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div style={styles.stats}>
              Stats: Total Matches: {totalMatches} | Home Wins: {homeWins} | Draws: {draws}
            </div>
          </div>
        )}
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
  paddingTop: "36px",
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
  list: {
    listStyle: "none",
    paddingLeft: 0,
    margin: "0 0 14px 0",
    display: "flex",
    flexDirection: "column",
    gap: 10
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    background: "#181c24",
    borderRadius: 7,
    padding: "10px 12px",
    fontWeight: 500,
    fontSize: 15,
    boxShadow: "0 2px 8px #0005"
  },
  resultText: {
    color: "#fff",
    fontWeight: 600,
    minWidth: 180
  },
  statusBadge: {
    borderRadius: 6,
    fontWeight: 700,
    fontSize: 13,
    padding: "2px 13px",
    display: "inline-block"
  },
  dateText: {
    color: "#adadad",
    fontWeight: 450,
    fontSize: 13,
    marginLeft: 10,
    minWidth: 70
  },
  stats: {
    textAlign: "center",
    marginTop: 8,
    color: "#b7bac4",
    fontWeight: 500,
    fontSize: 15
  }
};
