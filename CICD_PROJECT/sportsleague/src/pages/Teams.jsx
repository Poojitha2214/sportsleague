import React, { useState, useEffect } from "react";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch list of teams on component mount
  useEffect(() => {
    async function fetchTeams() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("http://localhost:8080/api/teams");
        if (!response.ok) throw new Error("Failed to fetch teams");
        const data = await response.json();
        setTeams(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchTeams();
  }, []);

  // Add new team
  async function addTeam(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setError(null);
    try {
      const response = await fetch("http://localhost:8080/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      if (!response.ok) throw new Error("Failed to add team");
      const newTeam = await response.json();
      setTeams(prev => [...prev, newTeam]);
      setInput("");
    } catch (err) {
      setError(err.message);
    }
  }

  // Remove team by id
  async function removeTeam(id) {
    setError(null);
    try {
      const response = await fetch(`http://localhost:8080/api/teams/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to remove team");
      setTeams(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h2 style={styles.title}>Teams Page</h2>
        <div style={styles.subtitle}>Manage your teams below</div>

        {error && <div style={{color: "red", marginBottom: 10}}>{error}</div>}

        <form onSubmit={addTeam} style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: 15 }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="New team name"
            style={styles.input}
            disabled={loading}
          />
          <button
            type="submit"
            style={styles.addBtn}
            disabled={loading}
          >
            {loading ? "Loading..." : "Add"}
          </button>
        </form>

        {loading ? (
          <div>Loading teams...</div>
        ) : (
          <ul style={styles.list}>
            {teams.map(t => (
              <li key={t.id} style={styles.listItem}>
                <span style={styles.teamName}>{t.name}</span>
                <button
                  onClick={() => removeTeam(t.id)}
                  style={styles.removeBtn}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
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
  input: {
    padding: "6px 9px",
    borderRadius: 6,
    border: "1px solid #223",
    fontSize: 15,
    minWidth: 0,
    width: 190
  },
  addBtn: {
    padding: "6px 16px",
    backgroundColor: "#238636",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontWeight: 600,
    marginTop: 6,
    cursor: "pointer"
  },
  list: {
    listStyle: "none",
    paddingLeft: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: 10
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#181c24",
    borderRadius: 7,
    padding: "10px 12px",
    fontWeight: 500,
    fontSize: 15,
    boxShadow: "0 2px 8px #0005"
  },
  teamName: {
    color: "#58a6ff",
    fontWeight: 600
  },
  removeBtn: {
    background: "#c1121f",
    color: "#fff",
    border: "none",
    fontWeight: 600,
    borderRadius: 4,
    padding: "3px 10px",
    cursor: "pointer"
  }
};
