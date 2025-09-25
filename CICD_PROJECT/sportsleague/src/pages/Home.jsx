import React from "react";

export default function Home() {
  return (
    <div style={outerStyles}>
      <div style={contentStyles}>
        <h1 style={styles.title}>Welcome</h1>
        <p style={styles.subtitle}>
          Manage leagues, teams, fixtures, player stats, live scores, and ticket bookings seamlessly in one platform.
        </p>
        <div style={styles.features}>
          <FeatureBox title="League & Team Management" description="Create, update, and remove leagues and teams." />
          <FeatureBox title="Match Scheduling" description="Schedule fixtures and instantly update live scores." />
          <FeatureBox title="Player Statistics" description="Track goals, assists, cards, and more." />
          <FeatureBox title="Fan Engagement" description="News, notifications, and ticket booking." />
        </div>
        <footer style={styles.footer}>
          © 2025 Sports League Management System. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

function FeatureBox({ title, description }) {
  return (
    <div style={styles.featureBox}>
      <div>{title}</div>
      <div style={{ fontWeight: 400, fontSize: 15 }}>{description}</div>
    </div>
  );
}

const outerStyles = {
  minHeight: "calc(100vh - 110px)", // adjust 110px as needed for your header/nav
  width: "100vw",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "transparent",
  paddingTop: "36px"              // add extra top padding for safety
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
  title: { fontSize: "1.4rem", fontWeight: 700, marginBottom: 8, letterSpacing: "-0.5px" },
  subtitle: { fontSize: "1.02rem", marginBottom: 24, color: "#b7bac4", fontWeight: 450 },
  features: { display: "grid", gridTemplateColumns: "1fr", gap: 12, marginBottom: 18 },
  featureBox: {
    background: "#181c24",
    borderRadius: 7,
    padding: "13px 10px",
    fontWeight: 600,
    fontSize: 15,
    boxShadow: "0 2px 8px #0005"
  },
  footer: { marginTop: 10, color: "#6e7681", fontSize: "0.87rem" }
};