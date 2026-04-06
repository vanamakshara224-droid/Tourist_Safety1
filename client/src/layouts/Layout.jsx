import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header"; // adjust path if needed

export default function Layout() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#111827", // dark background
        color: "#f9fafb",
      }}
    >
      {/* Common header */}
      <Header />

      {/* Page content */}
      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet /> {/* Render the current page here */}
      </main>
    </div>
  );
}