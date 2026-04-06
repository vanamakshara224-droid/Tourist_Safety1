import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const baseLink = {
  marginLeft: "12px",
  padding: "8px 12px",
  borderRadius: "8px",
  textDecoration: "none",
  fontWeight: 600,
  transition: "all 0.2s ease",
};

export default function Header() {
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    // ✅ Only frontend logout (no backend endpoint required)
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token"); // if you store JWTs
    navigate("/"); // back to login page
  };

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 20px",
        background: "linear-gradient(90deg, #1f2937, #111827)",
        borderRadius: "10px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
        marginBottom: "20px",
        color: "#fff",
      }}
    >
      {/* Left: App title */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ fontSize: "1.5rem" }}>🗺</div>
        <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>
          Tourist Safety App
        </div>
      </div>

      {/* Center: Navigation */}
      <nav style={{ display: "flex", alignItems: "center" }}>
        <NavLink
          to="/home"
          style={({ isActive }) => ({
            ...baseLink,
            color: isActive ? "#fff" : "#e5e7eb",
            backgroundColor: isActive ? "#2563eb" : "transparent",
          })}
        >
          HOME
        </NavLink>
        <NavLink
          to="/dashboard"
          style={({ isActive }) => ({
            ...baseLink,
            color: isActive ? "#fff" : "#e5e7eb",
            backgroundColor: isActive ? "#2563eb" : "transparent",
          })}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/itinerary"
          style={({ isActive }) => ({
            ...baseLink,
            color: isActive ? "#fff" : "#e5e7eb",
            backgroundColor: isActive ? "#2563eb" : "transparent",
          })}
        >
          Itinerary
        </NavLink>
        <NavLink
          to="/profile"
          style={({ isActive }) => ({
            ...baseLink,
            color: isActive ? "#fff" : "#e5e7eb",
            backgroundColor: isActive ? "#2563eb" : "transparent",
          })}
        >
          Profile
        </NavLink>
      </nav>

      {/* Right: User info + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {user && (
          <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>
            👤 {user.name || "Guest"}
          </span>
        )}
        <button
          onClick={handleLogout}
          style={{
            ...baseLink,
            backgroundColor: "#dc2626",
            color: "white",
            marginLeft: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
