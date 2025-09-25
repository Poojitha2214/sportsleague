import React, { useState, useEffect } from "react";

export default function TicketBooking() {
  const [match, setMatch] = useState({ homeTeam: 'Team A', awayTeam: 'Team B' });
  const [ticketsLeft, setTicketsLeft] = useState(80);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    // Optionally, fetch latest tickets left and match info
    // fetch("http://localhost:8080/api/tickets/info")
    //   .then(res => res.json())
    //   .then(data => {
    //     setMatch({ homeTeam: data.homeTeam, awayTeam: data.awayTeam });
    //     setTicketsLeft(data.ticketsLeft);
    //   });
  }, []);

  async function bookTickets(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    if (quantity < 1 || quantity > ticketsLeft) {
      setError('Enter valid ticket quantity');
      setLoading(false);
      return;
    }
    try {
      // await actual API POST here
      // const response = await fetch("http://localhost:8080/api/tickets/book", {...})
      setTicketsLeft(prev => prev - quantity);
      setSuccess('Your booking was successful!');
      setQuantity(1);
    } catch (err) {
      setError('Failed to book ticket');
    }
    setLoading(false);
  }

  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h2 style={styles.title}>Ticket Booking</h2>
        <div>
          <img src="https://cdn-icons-png.flaticon.com/512/189/189001.png" alt="ticket" width={50} style={{ opacity: .8, margin: "7px 0" }} />
        </div>
        <div style={styles.subtitle}>
          Reserve your seats for <b>{match.homeTeam} vs {match.awayTeam}</b>
        </div>
        <div style={styles.ticketsLeft}>
          Only <b style={{ color: "#d7a800", fontSize: 18 }}>{ticketsLeft}</b> tickets left!
        </div>
        <form onSubmit={bookTickets} style={styles.form}>
          <input
            type="number"
            min={1}
            max={ticketsLeft}
            value={quantity}
            onChange={e => setQuantity(Number(e.target.value))}
            style={styles.input}
            disabled={loading}
          />
          <button type="submit" style={styles.bookBtn} disabled={loading || ticketsLeft < 1}>
            {loading ? "Booking..." : "Book"}
          </button>
        </form>
        {error && <div style={{ color: "red", marginTop: 5 }}>{error}</div>}
        {success && <div style={{ color: "green", marginTop: 5 }}>{success}</div>}
        <div style={styles.tip}>
          <b>Tip:</b> Show this screen at the gate for quick entry.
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
  title: { fontSize: "1.3rem", fontWeight: 700, marginBottom: 3, letterSpacing: "-0.5px" },
  subtitle: { fontSize: "1.07rem", color: "#b7bac4", marginBottom: 12, fontWeight: 500 },
  ticketsLeft: { fontSize: 17, color: "#d7a800", marginBottom: 12, fontWeight: 600 },
  form: { display: "flex", gap: 10, justifyContent: "center", alignItems: "center", marginBottom: 15 },
  input: {
    padding: "6px 15px",
    borderRadius: 6,
    border: "1px solid #554",
    fontSize: 18,
    width: 55,
    background: "#181c24",
    color: "#fff",
    textAlign: "center"
  },
  bookBtn: {
    padding: "8px 26px",
    backgroundColor: "#1da733",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: 700,
    fontSize: "1.1rem",
    boxShadow: "0 2px 8px #0002"
  },
  tip: {
    marginTop: 10,
    color: "#3cd2ff",
    fontSize: "15px",
    fontWeight: 500
  }
};
