import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("currentUser") || "{}");

  return (
    <div className="container page-wrapper">
      <div style={{ textAlign: "center", padding: "4rem 0" }}>
        <h1>Welcome, {user.name || "User"}!</h1>
        <p
          style={{
            fontSize: "1.2rem",
            color: "var(--muted-color)",
            marginBottom: "2rem",
          }}
        >
          This is your personal dashboard.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <Link
            to="/admin/profile"
            className="btn-primary"
            style={{ textDecoration: "none" }}
          >
            View Profile
          </Link>
          <Link
            to="/"
            className="btn-primary"
            style={{
              background: "transparent",
              border: "2px solid var(--primary-color)",
              color: "var(--primary-color)",
            }}
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
