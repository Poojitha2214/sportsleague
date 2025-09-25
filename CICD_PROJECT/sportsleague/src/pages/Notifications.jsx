import React from "react";

export default function Notifications() {
  // Demo notifications (replace with your backend or logic as needed)
  const notifications = [
    {
      type: "match",
      msg: "Premier League: Arsenal drew 2-2 with Manchester City.",
      time: "2 min ago"
    },
    {
      type: "info",
      msg: "Your ticket booking for Chelsea vs Liverpool is confirmed.",
      time: "10 min ago"
    },
    {
      type: "update",
      msg: "Live standings updated after today's matches.",
      time: "30 min ago"
    }
  ];

  // Icon and color by notification type
  const icon = {
    match: { symbol: "⚽", color: "#1da225" },
    info: { symbol: "🎟", color: "#2b6ee9" },
    update: { symbol: "⭐", color: "#edb020" }
  };

  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h2 style={styles.title}>Notifications</h2>
        <div style={styles.subtitle}>Stay updated with the latest events and alerts</div>
        <ul style={styles.list}>
          {notifications.map((n, i) => (
            <li key={i} style={styles.listItem}>
              <span style={{
                display: "inline-block",
                fontSize: "1.13em",
                fontWeight: 700,
                color: icon[n.type].color,
                marginRight: "11px"
              }}>
                {icon[n.type].symbol}
              </span>
              <span style={{flex: 1, textAlign: "left"}}>{n.msg}</span>
              <span style={{
                color: "#b7bac4",
                fontSize: 13,
                marginLeft: 12,
                whiteSpace: "nowrap"
              }}>{n.time}</span>
            </li>
          ))}
        </ul>
        <div style={styles.footer}>
          Tip: Check here each time you log in for real-time match, ticket, and feature notifications!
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
  subtitle: { fontSize: "1.01rem", marginBottom: 18, color: "#b7bac4", fontWeight: 450 },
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
    background: "#181c24",
    borderRadius: 7,
    padding: "10px 13px",
    fontWeight: 500,
    fontSize: 15,
    boxShadow: "0 2px 8px #0005"
  },
  footer: {
    marginTop: 13,
    color: "#b7bac4",
    fontSize: "0.94rem"
  }
};