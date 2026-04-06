import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { reportIncident, sendEmergencyAlert } from "../services/api";

// Generate random crowd points
function generateRandomPoints(lat, lng, count = 40, radius = 3000) {
  const points = [];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.sqrt(Math.random()) * radius;
    const dx = (distance * Math.cos(angle)) / 111320;
    const dy = (distance * Math.sin(angle)) / 110540;
    points.push([lat + dy, lng + dx]);
  }
  return points;
}

// Crowd markers layer
const MarkersLayer = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (!map || points.length === 0) return;
    const icon = L.divIcon({
      html: "👤",
      className: "",
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });
    const markers = points.map(([lat, lng]) =>
      L.marker([lat, lng], { icon }).addTo(map)
    );
    return () => markers.forEach((m) => map.removeLayer(m));
  }, [map, points]);
  return null;
};

// Location button
const LocateButton = ({ onClick }) => (
  <button
    onClick={onClick}
    style={{
      position: "absolute",
      top: 20,
      right: 20,
      zIndex: 1000,
      background: "linear-gradient(135deg,#ff4444,#cc0000)",
      border: "none",
      borderRadius: "50%",
      width: "50px",
      height: "50px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    }}
    title="Go to my location"
  >
    📍
  </button>
);

export default function Dashboard() {
  const [coords, setCoords] = useState(null);
  const [crowdPoints, setCrowdPoints] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [showIncidentModal, setShowIncidentModal] = useState(false);
  const [newIncident, setNewIncident] = useState({ type: "", location: "" });
  const [loading, setLoading] = useState(false);
  const [sendingEmergency, setSendingEmergency] = useState(false);
  const mapRef = useRef();

  // ✅ Get current location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords([latitude, longitude]);
        setCrowdPoints(generateRandomPoints(latitude, longitude, 40, 3000));
      },
      () => {
        // fallback: Delhi
        setCoords([28.6139, 77.209]);
        setCrowdPoints(generateRandomPoints(28.6139, 77.209, 40, 3000));
      }
    );
  }, []);

  // ✅ Fetch incidents (public)
  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/incidents");
        if (res.ok) {
          const data = await res.json();
          setIncidents(data.incidents || []);
        } else {
          console.warn("Failed to fetch incidents");
        }
      } catch (err) {
        console.error("Error fetching incidents:", err);
      }
    };
    fetchIncidents();
  }, []);

  // ✅ Recenter to user
  const handleLocateMe = () => {
    if (!navigator.geolocation) return alert("Geolocation not supported");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords([latitude, longitude]);
        if (mapRef.current) {
          mapRef.current.setView([latitude, longitude], 16);
          if (mapRef.current._userMarker)
            mapRef.current.removeLayer(mapRef.current._userMarker);
          const marker = L.marker([latitude, longitude], {
            icon: L.icon({
              iconUrl:
                "https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi-dotless.png",
              iconSize: [32, 32],
              iconAnchor: [16, 32],
            }),
          }).addTo(mapRef.current);
          mapRef.current._userMarker = marker;
        }
      },
      (err) => alert("Unable to retrieve location: " + err.message)
    );
  };

  // ✅ Submit incident (no token)
  const addIncident = async () => {
    if (!newIncident.type || !newIncident.location)
      return alert("Please fill all fields");

    setLoading(true);
    try {
      const data = await reportIncident(newIncident);
      setIncidents((prev) => [...prev, data.incident]);
      setShowIncidentModal(false);
      setNewIncident({ type: "", location: "" });
      alert("Incident reported successfully!");
    } catch (err) {
      console.error("Error submitting incident:", err);
      alert("Failed to submit incident. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Panic alert
  const sendEmergency = async () => {
    setSendingEmergency(true);
    try {
      const pos = await new Promise((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject)
      );
      const { latitude, longitude, accuracy } = pos.coords;
      const data = await sendEmergencyAlert({
        latitude,
        longitude,
        accuracy,
        timestamp: new Date().toISOString(),
        emergencyType: "panic_button",
      });
      alert(data.message || "Emergency alert sent!");
    } catch (err) {
      console.error(err);
      alert("Error sending alert: " + err.message);
    } finally {
      setSendingEmergency(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
        color: "#fff",
        paddingBottom: "60px",
      }}
    >
      {/* 🌍 Map Section */}
      <div
        style={{
          margin: "32px auto",
          padding: "24px",
          maxWidth: "800px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
          position: "relative",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "12px" }}>
          🗺 Tourist Crowd Map
        </h2>
        <LocateButton onClick={handleLocateMe} />
        <div
          style={{
            width: "100%",
            height: "400px",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {coords && (
            <MapContainer
              center={coords}
              zoom={14}
              style={{ height: "100%", width: "100%" }}
              whenCreated={(mapInstance) => (mapRef.current = mapInstance)}
            >
              <TileLayer
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MarkersLayer points={crowdPoints} />
            </MapContainer>
          )}
        </div>
      </div>

      {/* 🚨 Emergency Button */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <button
          onClick={sendEmergency}
          disabled={sendingEmergency}
          style={{
            padding: "12px 20px",
            background: sendingEmergency ? "#9ca3af" : "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {sendingEmergency ? "Sending..." : "🚨 Send Emergency Alert"}
        </button>
      </div>

      {/* 🧾 Incident Reporting */}
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto 80px",
          padding: "20px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "12px",
        }}
      >
        <h2>🧾 Report an Incident</h2>
        <button
          onClick={() => setShowIncidentModal(true)}
          style={{
            padding: "10px 16px",
            border: "none",
            borderRadius: "8px",
            background: "#ff5555",
            color: "#fff",
            cursor: "pointer",
            marginBottom: "16px",
          }}
        >
          + New Incident
        </button>
        <ul>
          {incidents.map((i) => (
            <li key={i.id}>
              #{i.id} - {i.type} at {i.location} ({i.status})
            </li>
          ))}
        </ul>
      </div>

      {/* 🪟 Incident Modal */}
      {showIncidentModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              padding: "30px",
              borderRadius: "12px",
              width: "300px",
            }}
          >
            <h3>New Incident</h3>
            <input
              type="text"
              placeholder="Type"
              value={newIncident.type}
              onChange={(e) =>
                setNewIncident({ ...newIncident, type: e.target.value })
              }
              style={{ width: "100%", padding: "8px", margin: "8px 0" }}
            />
            <input
              type="text"
              placeholder="Location"
              value={newIncident.location}
              onChange={(e) =>
                setNewIncident({ ...newIncident, location: e.target.value })
              }
              style={{ width: "100%", padding: "8px", margin: "8px 0" }}
            />
            <button
              onClick={addIncident}
              disabled={loading}
              style={{
                background: "#22c55e",
                padding: "10px 12px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#fff",
                marginRight: "10px",
              }}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
            <button
              onClick={() => setShowIncidentModal(false)}
              style={{
                background: "#ef4444",
                padding: "10px 12px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
