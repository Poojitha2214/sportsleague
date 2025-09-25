import React, { useState, useEffect } from "react";

export default function Leagues() {
  const [leagues, setLeagues] = useState([]);
  const [input, setInput] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLeagues() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("http://localhost:8080/api/leagues");
        if (!response.ok) throw new Error("Failed to fetch leagues");
        const data = await response.json();
        setLeagues(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchLeagues();
  }, []);

  async function addLeague(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setError(null);
    try {
      const newLeague = {
        name: trimmed,
        color: '#7ad751',
        desc: desc || "No description",
        date: new Date().toISOString().slice(0,10)
      };
      const response = await fetch("http://localhost:8080/api/leagues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLeague)
      });
      if (!response.ok) throw new Error("Failed to add league");
      const createdLeague = await response.json();
      setLeagues(prev => [...prev, createdLeague]);
      setInput("");
      setDesc("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteLeague(id) {
    setError(null);
    try {
      const response = await fetch(`http://localhost:8080/api/leagues/${id}`, {
        method: "DELETE"
      });
      if (!response.ok) throw new Error("Failed to delete league");
      setLeagues(prev => prev.filter(l => l.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h2 style={styles.title}>Leagues Page</h2>
        <div style={styles.subtitle}>
          <span style={{fontSize:18}}>🏆</span> Manage your leagues below
        </div>

        {error && <div style={{ color:"red", marginBottom: 10 }}>{error}</div>}

        <form onSubmit={addLeague} style={{ display: "flex", flexDirection:"column", gap: "10px", alignItems: "center", marginBottom: 15 }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="New league name"
            style={styles.input}
            disabled={loading}
          />
          <input
            type="text"
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="Optional Description"
            style={styles.input}
            disabled={loading}
          />
          <button type="submit" style={styles.addBtn} disabled={loading}>
            {loading ? "Loading..." : "Add"}
          </button>
        </form>

        {loading ? (
          <div>Loading leagues...</div>
        ) : (
          <ul style={styles.list}>
            {leagues.map((l, idx) => (
              <li key={l.id} style={styles.listItem}>
                <span style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize: "1.2em", color: l.color, marginRight: 4 }}>🏆</span>
                  <span style={{ color: l.color, fontWeight:600 }} title={l.desc}>
                    {l.name}
                  </span>
                </span>
                <span>
                  <span style={{ color:"#a8c4fa", fontSize:13, marginRight:8 }}>
                    {l.desc} <span style={{ color:"#edb020", marginLeft:6 }}>({l.date})</span>
                  </span>
                  <button onClick={() => deleteLeague(l.id)} style={styles.removeBtn}>Remove</button>
                </span>
              </li>
            ))}
          </ul>
        )}

        <div style={styles.footer}>
          <span style={{ color: "#2b6ee9" }}>Tip:</span> Hover league names for more info. Leagues with trophies are top-tier!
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
  maxWidth: 420,
  width: "95%",
  minWidth: 320,
  color: "#fff",
  textAlign: "center"
};

const styles = {
  title: { fontSize: "1.32rem", fontWeight: 700, marginBottom: 6, letterSpacing: "-0.5px" },
  subtitle: { fontSize: "1.05rem", marginBottom: 16, color: "#b7bac4", fontWeight: 450 },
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
