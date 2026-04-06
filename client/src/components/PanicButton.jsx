import { useState } from "react";

export default function PanicButton() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handlePanicPress = () => {
    if (!navigator.geolocation) {
      setMessage("Geolocation not supported in this browser.");
      return;
    }

    setLoading(true);
    setMessage("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const token = localStorage.getItem("token"); // ✅ Get JWT from localStorage
        if (!token) {
          setMessage("You must be logged in to send an emergency alert.");
          setLoading(false);
          return;
        }

        const payload = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date().toISOString(),
          emergencyType: "panic_button",
        };

        try {
          const res = await fetch("http://localhost:5000/api/emergency", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`, // ✅ Send token
            },
            body: JSON.stringify(payload),
          });

          if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.message || "Network response was not ok");
          }

          const data = await res.json();
          setMessage(`✅ ${data.message}`);
        } catch (err) {
          console.error(err);
          setMessage("❌ Failed to send alert: " + err.message);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setMessage("Error getting location: " + error.message);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div
      style={{
        height: "60vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f3f4f6",
      }}
    >
      <h1 style={{ color: "#b91c1c", marginBottom: 24 }}>
        Emergency Panic Button
      </h1>

      <button
        onClick={handlePanicPress}
        disabled={loading}
        style={{
          background: "#ef4444",
          color: "white",
          fontSize: 22,
          padding: "20px 40px",
          borderRadius: "9999px",
          border: "none",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "all 0.2s ease-in-out",
          transform: loading ? "scale(0.98)" : "scale(1)",
        }}
      >
        {loading ? "Sending..." : "🚨 Panic Button"}
      </button>

      {message && (
        <p
          style={{
            marginTop: 20,
            fontWeight: "500",
            color: message.includes("✅") ? "#16a34a" : "#374151",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
