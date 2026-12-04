import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#F8FAFC", padding: "24px", textAlign: "center" }}>
      <h1 style={{ fontSize: "48px", fontWeight: 800, color: "#1E293B", margin: 0 }}>404</h1>
      <p style={{ color: "#64748B", marginTop: "8px", marginBottom: "20px" }}>
        The page you are looking for does not exist in Smart Student Hub.
      </p>
      <Link
        to="/"
        style={{ padding: "10px 20px", borderRadius: "10px", background: "#2563EB", color: "#fff", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}
      >
        Back to Home / Login
      </Link>
    </div>
  );
}

export default NotFound;
