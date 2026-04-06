
import { useState, useEffect, useRef } from "react"
import { MapContainer, TileLayer, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import "./PoliceDashboard.css"

// --- Dummy Stats Data ---
const statsData = [
  {
    title: "Active Zones",
    value: "2,847",
    change: "+12%",
    trend: "up",
    description: "Currently monitored areas",
    icon: "📍",
    color: "blue",
  },
  {
    title: "Alert Index",
    value: "23",
    change: "-8%",
    trend: "down",
    description: "Active security incidents",
    icon: "⚠",
    color: "purple",
  },
  {
    title: "High-Risk Zones",
    value: "7",
    change: "+2%",
    trend: "up",
    description: "Areas with elevated threat level",
    icon: "🛡",
    color: "red",
  },
  {
    title: "Missing Person Cases",
    value: "3",
    change: "-1%",
    trend: "down",
    description: "Currently under investigation",
    icon: "👥",
    color: "yellow",
  },
]

// --- Dummy Alerts ---
const recentAlerts = [
  { id: "ALT-001", tourist: "Zhang Wei", location: "Chandni Chowk", time: "5 min ago", status: "investigating", priority: "high" },
  { id: "ALT-002", tourist: "Sarah Johnson", location: "India Gate", time: "12 min ago", status: "resolved", priority: "medium" },
  { id: "ALT-003", tourist: "Ahmed Hassan", location: "Red Fort", time: "18 min ago", status: "active", priority: "critical" },
  { id: "ALT-004", tourist: "Maria Garcia", location: "Restricted Zone A", time: "25 min ago", status: "acknowledged", priority: "low" },
]

// --- Dummy e-FIR Cases ---
const efirCases = [
  { id: "EFR-2024-001", tourist: "Zhang Wei", incident: "Missing Person Report", officer: "Inspector Sachin", status: "pending", created: "2 hours ago" },
  { id: "EFR-2024-002", tourist: "Ahmed Hassan", incident: "Security Incident", officer: "Constable Priya", status: "completed", created: "4 hours ago" },
]

// --- Generate random tourist points ---
function generateRandomPoints(lat, lng, count = 40, radius = 3000) {
  const points = []
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2
    const distance = Math.sqrt(Math.random()) * radius
    const dx = (distance * Math.cos(angle)) / 111320
    const dy = (distance * Math.sin(angle)) / 110540
    const newLat = lat + dy
    const newLng = lng + dx
    points.push([newLat, newLng])
  }
  return points
}

// --- Tourist Markers Layer ---
const MarkersLayer = ({ points }) => {
  const map = useMap()
  useEffect(() => {
    if (!map || points.length === 0) return

    const customIcon = L.divIcon({
      html: "👤",
      className: "",
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    })

    const markers = points.map(([lat, lng]) =>
      L.marker([lat, lng], { icon: customIcon }).addTo(map)
    )

    return () => markers.forEach((m) => map.removeLayer(m))
  }, [map, points])
  return null
}

// --- Locate Me Button ---
const LocateButton = ({ onClick }) => (
  <button
    onClick={onClick}
    style={{
      position: "absolute",
      bottom: "20px",
      right: "20px",
      zIndex: 1000,
      background: "#ef4444",
      border: "none",
      borderRadius: "50%",
      width: "52px",
      height: "52px",
      boxShadow: "0 3px 8px rgba(0,0,0,0.25)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    }}
    title="Go to my location"
  >
    {/* Location Icon */}
    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="white" viewBox="0 0 24 24">
      <path d="M12 2c-.552 0-1 .448-1 1v1.071C7.061 4.562 4 7.936 4 12c0 4.064 3.061 7.438 7 7.929V21c0 .552.448 1 1 1s1-.448 1-1v-1.071c3.939-.491 7-3.865 7-7.929 0-4.064-3.061-7.438-7-7.929V3c0-.552-.448-1-1-1zm0 6a4 4 0 110 8 4 4 0 010-8z"/>
    </svg>
  </button>
)

function DashboardOverview() {
  const [searchQuery, setSearchQuery] = useState("")
  const [coords, setCoords] = useState([28.6139, 77.209]) // default Delhi
  const [crowdPoints, setCrowdPoints] = useState([])
  const mapRef = useRef()

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        setCoords([latitude, longitude])
        setCrowdPoints(generateRandomPoints(latitude, longitude, 50, 3000))
      },
      () => {
        // fallback with dummy points
        setCrowdPoints(generateRandomPoints(28.6139, 77.209, 50, 3000))
      }
    )
  }, [])

  const userMarkerRef = useRef(null);

const handleLocateMe = () => {
  if (!mapRef.current) return;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      mapRef.current.setView([latitude, longitude], 16, { animate: true });

      // Remove old marker if any
      if (userMarkerRef.current) {
        mapRef.current.removeLayer(userMarkerRef.current);
      }

      // Add new marker at current location
      userMarkerRef.current = L.marker([latitude, longitude], {
        icon: L.icon({
          iconUrl: "https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2.png",
          iconSize: [28, 28],
          iconAnchor: [14, 28],
        }),
      }).addTo(mapRef.current);
    },
    (err) => {
      alert("Could not get your location: " + err.message);
    }
  );
};



  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard Overview</h1>
      <p className="dashboard-subtitle">Real-time monitoring and incident response system</p>

      {/* Stats Section */}
      <div className="stats-grid">
        {statsData.map((stat, i) => (
          <div key={i} className={`stat-card ${stat.color}`}>
            <div className="stat-header">
              <h3>{stat.title}</h3>
              <span className="stat-icon">{stat.icon}</span>
            </div>
            <p className="stat-value">{stat.value}</p>
            <p className={`stat-change ${stat.trend === "up" ? "up" : "down"}`}>{stat.change}</p>
            <p className="stat-desc">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Alerts Section */}
      <div className="section">
        <h2>Recent Alerts</h2>
        <input
          type="text"
          placeholder="Search alerts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tourist</th>
              <th>Location</th>
              <th>Time</th>
              <th>Status</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {recentAlerts
              .filter((alert) =>
                alert.tourist.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((alert) => (
                <tr key={alert.id}>
                  <td>{alert.id}</td>
                  <td>{alert.tourist}</td>
                  <td>{alert.location}</td>
                  <td>{alert.time}</td>
                  <td className={`status ${alert.status}`}>{alert.status}</td>
                  <td className={`priority ${alert.priority}`}>{alert.priority}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* e-FIR Section */}
      <div className="section">
        <h2>e-FIR Cases</h2>
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tourist</th>
              <th>Incident</th>
              <th>Officer</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {efirCases.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.tourist}</td>
                <td>{c.incident}</td>
                <td>{c.officer}</td>
                <td>{c.status}</td>
                <td>{c.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tourists Heatmap Section */}
      <div className="section heatmap-section">
        <h2 className="heatmap-title">🗺 Tourists Heatmap</h2>
        <div className="heatmap-container" style={{ position: "relative" }}>
          <MapContainer
            center={coords}
            zoom={14}
            style={{ height: "400px", width: "100%", borderRadius: "12px" }}
            whenCreated={(mapInstance) => (mapRef.current = mapInstance)}
          >
            <TileLayer
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MarkersLayer points={crowdPoints} />
          </MapContainer>

          {/* Red Locate Button */}
          <LocateButton onClick={handleLocateMe} />
        </div>
      </div>
    </div>
  )
}

export default DashboardOverview