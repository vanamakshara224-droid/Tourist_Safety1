import { useState, useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import "./PoliceDashboard.css" // reuse styles if you want
import { Link } from "react-router-dom";
// Custom icon for emergencies
const emergencyIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/564/564619.png", // or any red alert icon url
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -30],
});

export default function EmergenciesPage() {
  const [emergencies, setEmergencies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Example API endpoint to fetch emergencies
  const fetchEmergencies = async () => {
    try {
      setLoading(true)
      setError(null)
      // Replace with your real API URL & auth headers if needed
      const res = await fetch("/api/emergency")
      if (!res.ok) throw new Error("Failed to fetch emergencies")
      const data = await res.json()
      setEmergencies(data.emergencies || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmergencies()
  }, [])

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Emergencies</h1>
      {loading && <p>Loading emergencies...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {!loading && !error && emergencies.length === 0 && <p>No emergencies found.</p>}

      {!loading && !error && emergencies.length > 0 && (
        <>
          <table className="styled-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tourist</th>
                <th>Location</th>
                <th>Latitude</th>
                <th>Longitude</th>
                <th>Type</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {emergencies.map((emg) => (
                <tr key={emg._id || emg.id}>
                  <td>{emg._id || emg.id}</td>
                  <td>{emg.touristName || emg.tourist?.name || "Unknown"}</td>
                  <td>{emg.location || "Unknown"}</td>
                  <td>{emg.latitude || emg.lastEmergency?.latitude || "-"}</td>
                  <td>{emg.longitude || emg.lastEmergency?.longitude || "-"}</td>
                  <td>{emg.emergencyType || emg.lastEmergency?.emergencyType || "-"}</td>
                  <td>{new Date(emg.createdAt || emg.lastEmergency?.timestamp).toLocaleString()}</td>
                  <td>{emg.status || "active"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Map showing emergency points */}
          <div style={{ height: "400px", marginTop: "1rem", borderRadius: "12px", overflow: "hidden" }}>
            <MapContainer
              center={[28.6139, 77.209]} // default center, or compute center from emergencies
              zoom={12}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {emergencies.map((emg) => {
                const lat = emg.latitude || emg.lastEmergency?.latitude
                const lng = emg.longitude || emg.lastEmergency?.longitude
                if (!lat || !lng) return null
                return (
                  <Marker key={emg._id || emg.id} position={[lat, lng]} icon={emergencyIcon}>
                    <Popup>
                      <strong>{emg.touristName || emg.tourist?.name || "Unknown Tourist"}</strong>
                      <br />
                      Type: {emg.emergencyType || emg.lastEmergency?.emergencyType}
                      <br />
                      Location: {emg.location}
                      <br />
                      Time: {new Date(emg.createdAt || emg.lastEmergency?.timestamp).toLocaleString()}
                    </Popup>
                  </Marker>
                )
              })}
            </MapContainer>
          </div>
        </>
      )}
    </div>
  )
}
