import React, { useState, useEffect } from "react";

export default function Standings() {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8080/api/standings")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch standings");
        return res.json();
      })
      .then(setStandings)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function renderForm(formArr) {
    return (
      <span style={{ display: "flex", gap: 2 }}>
        {formArr.map((f, idx) => {
          let content, color, bg;
          if (f === "W") {
            content = "W";
            color = "#238636";
            bg = "#eaffea";
          } else if (f === "D") {
            content = "D";
            color = "#b1960e";
            bg = "#fffbe6";
          } else {
            content = "L";
            color = "#c1121f";
            bg = "#ffeaea";
          }
          return (
            <span key={idx}
              style={{
                display: "inline-block",
                fontWeight: 700,
                borderRadius: 5,
                fontSize: 15,
                color: color,
                background: bg,
                padding: "2px 9px",
                boxShadow: "0 0 1px #888"
              }}>
              {content}
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h2 style={styles.title}>Standings</h2>
        <div style={styles.subtitle}>Live league table &amp; team form</div>

        {error && <div style={{color: "red", marginBottom: 10}}>{error}</div>}

        <div style={{overflowX: "auto", marginBottom: 12}}>
          {loading ? (
            <div>Loading standings...</div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr style={styles.headerRow}>
                  <th style={styles.th}>#</th>
                  <th style={styles.th}>Team</th>
                  <th style={styles.th}>P</th>
                  <th style={styles.th}>W</th>
                  <th style={styles.th}>D</th>
                  <th style={styles.th}>L</th>
                  <th style={styles.th}>Pts</th>
                  <th style={styles.th}>Form</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((team, idx) => (
                  <tr key={team.id || idx} style={styles.row}>
                    <td style={styles.td}><span style={styles.rank}>{idx + 1}</span></td>
                    <td style={styles.td}>
                      <span style={styles.teamInitial}>{team.shortCode}</span>
                      <span style={styles.teamName}>{team.name}</span>
                    </td>
                    <td style={styles.td}>{team.played}</td>
                    <td style={styles.td}>{team.won}</td>
                    <td style={styles.td}>{team.drawn}</td>
                    <td style={styles.td}>{team.lost}</td>
                    <td style={styles.td}><b>{team.points}</b></td>
                    <td style={styles.td}>{renderForm(team.form || [])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div style={styles.legend}>
          W: Win | D: Draw | L: Loss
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
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center",
    background: "none",
    color: "#fff"
  },
  headerRow: {
    background: "#171c22"
  },
  th: {
    fontSize: 14,
    padding: "7px 4px",
    fontWeight: 700,
    borderBottom: "1px solid #222"
  },
  td: {
    padding: "6px",
    fontWeight: 500,
    borderBottom: "1px solid #181c24"
  },
  rank: {
    fontWeight: 700,
    color: "#58a6ff",
    fontSize: 16
  },
  teamInitial: {
    background: "#23283b",
    color: "#58a6ff",
    fontWeight: 700,
    borderRadius: 3,
    padding: "2px 6px",
    marginRight: "8px",
    fontSize: 13,
    letterSpacing: "1px"
  },
  teamName: {
    fontWeight: 600,
    fontSize: 15,
    marginLeft: 2
  },
  legend: {
    color: "#b7bac4",
    fontWeight: 500,
    fontSize: 15,
    marginTop: 8
  }
};
