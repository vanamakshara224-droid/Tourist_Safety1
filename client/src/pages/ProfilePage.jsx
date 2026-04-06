import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { getTouristProfile } from "../services/api";
import { maskMobile, maskAadhar } from "../utils/mask";

export default function ProfilePage() {
  const { user, setUser } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sendingAlert, setSendingAlert] = useState(false);

  // ✅ Fetch tourist profile
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const data = await getTouristProfile();
        setUser(data.tourist || data); // Adjust depending on API response
      } catch (err) {
        console.error("Profile load error:", err);
        setError("Failed to load profile.");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate, setUser]);

  // ✅ Send emergency alert
  const handleEmergency = async () => {
    setSendingAlert(true);
    try {
      const position = await new Promise((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject)
      );

      const { latitude, longitude, accuracy } = position.coords;

      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/emergency", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          latitude,
          longitude,
          accuracy,
          timestamp: new Date().toISOString(),
          emergencyType: "panic",
        }),
      });

      const data = await res.json();
      alert(data.message || "Emergency alert sent!");
    } catch (err) {
      alert("Error sending alert: " + err.message);
    } finally {
      setSendingAlert(false);
    }
  };

  // ✅ Loading or Error
  if (loading) return <div style={{ padding: "2rem" }}>Loading profile...</div>;
  if (error || !user) return <div style={{ padding: "2rem", color: "red" }}>{error || "Unable to load user"}</div>;

  // ✅ Emergency contacts
  const emergencyContacts = [
    { name: "Police", number: "100" },
    { name: "Ambulance", number: "108" },
    ...((user.emergencyContacts || []).map((c) => ({
      name: c.name,
      number: c.mobileNo || "Not Provided",
    }))),
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #fbc2eb 0%, #93c5fd 100%)",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "38px 32px",
          borderRadius: "18px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          width: "400px",
          fontFamily: "Segoe UI, sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "18px",
            boxShadow: "0 2px 8px rgba(37,99,235,0.10)",
          }}
        >
          <span style={{ fontSize: "2.8rem", color: "#fff" }}>👤</span>
        </div>

        <h2 style={{ color: "#2563eb", fontWeight: 700, fontSize: "2rem", marginBottom: "18px" }}>
          Profile
        </h2>

        {/* Profile Info */}
        <InfoField label="Name" value={user.name || user.username} />
        <InfoField label="Age" value={user.age} />
        <InfoField label="Mobile" value={user.mobileNo ? maskMobile(user.mobileNo) : "Not Provided"} />
        <InfoField label="Aadhaar" value={user.aadharNo ? maskAadhar(user.aadharNo) : "Not Provided"} />
        {user.gender && <InfoField label="Gender" value={user.gender} />}

        {/* Emergency Contacts */}
        <h3
          style={{
            marginTop: "20px",
            marginBottom: "12px",
            color: "#dc2626",
            fontWeight: 700,
            fontSize: "1.2rem",
            alignSelf: "flex-start",
          }}
        >
          🚨 Emergency Contacts
        </h3>

        <div style={{ width: "100%" }}>
          {emergencyContacts.map((c, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#fef2f2",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "8px",
                border: "1px solid #fecaca",
              }}
            >
              <span style={{ fontWeight: 600, color: "#b91c1c" }}>{c.name}</span>
              <span style={{ fontFamily: "monospace", color: "#991b1b" }}>{c.number}</span>
            </div>
          ))}
        </div>

        {/* Emergency Button */}
        <button
          onClick={handleEmergency}
          disabled={sendingAlert}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: sendingAlert ? "#9ca3af" : "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          {sendingAlert ? "Sending..." : "Send Emergency Alert"}
        </button>
      </div>
    </div>
  );
}

// 🔹 Reusable Info field
function InfoField({ label, value }) {
  return (
    <div style={{ width: "100%", marginBottom: "10px" }}>
      <label style={{ color: "#64748b", fontWeight: 600 }}>{label}</label>
      <div
        style={{
          background: "#f1f5f9",
          padding: "10px",
          borderRadius: "8px",
          marginTop: "4px",
          fontSize: "1.08rem",
          color: "#111827",
          fontWeight: 500,
        }}
      >
        {value || "Not Provided"}
      </div>
    </div>
  );
}
