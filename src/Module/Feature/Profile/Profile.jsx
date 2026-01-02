import React, { useState } from "react";

const Profile = () => {
  const [user] = useState(() => {
    const storedUser = localStorage.getItem("currentUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  if (!user) {
    return (
      <div
        className="container"
        style={{ padding: "4rem 0", textAlign: "center" }}
      >
        <h2>Please log in to view your profile.</h2>
      </div>
    );
  }

  return (
    <div className="container page-wrapper">
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "var(--paper-color)",
          padding: "3rem",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-md)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "var(--primary-color)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "3rem",
            fontWeight: "bold",
            margin: "0 auto 1.5rem auto",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          {user.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>

        <h1 style={{ marginBottom: "0.5rem", fontSize: "2.5rem" }}>
          {user.name}
        </h1>
        <p
          style={{
            color: "var(--muted-color)",
            fontSize: "1.2rem",
            marginBottom: "2rem",
          }}
        >
          {user.email}
        </p>

        <div
          style={{
            borderTop: "1px solid rgba(0,0,0,0.05)",
            paddingTop: "2rem",
            display: "flex",
            justifyContent: "space-around",
          }}
        >
          <div>
            <span
              style={{
                display: "block",
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "var(--primary-color)",
              }}
            >
              0
            </span>
            <span
              style={{
                color: "var(--muted-color)",
                fontSize: "0.9rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Posts
            </span>
          </div>
          <div>
            <span
              style={{
                display: "block",
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "var(--primary-color)",
              }}
            >
              0
            </span>
            <span
              style={{
                color: "var(--muted-color)",
                fontSize: "0.9rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Likes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
