import React, { useEffect, useRef, useState } from "react";

export default function MapPage() {
  const mapRef = useRef(null);
  const [mapInstance, setMapInstance] = useState(null);

  useEffect(() => {
  if (window.google && window.google.maps) {
    // If script already loaded, just initialize map
    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: 28.6139, lng: 77.2090 },
      zoom: 12,
    });
    setMapInstance(map);
    return;
  }

  if (!document.getElementById("google-maps-script")) {
    const script = document.createElement("script");
    script.id = "google-maps-script";
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyCLH08LrtWHhV8o2-0sB7KgzU1ZEmv-CaQ`;
    script.async = true;
    script.onload = () => {
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: 28.6139, lng: 77.2090 },
        zoom: 12,
      });
      setMapInstance(map);
    };
    document.body.appendChild(script);
  }
}, []);

const markerRef = useRef(null);
  const handleLocateMe = () => {
  // ... your existing code ...
  if (mapInstance) {
    mapInstance.setCenter({ lat: latitude, lng: longitude });
    mapInstance.setZoom(17);

    // Remove old marker
    if (markerRef.current) {
      markerRef.current.setMap(null);
    }

    markerRef.current = new window.google.maps.Marker({
      position: { lat: latitude, lng: longitude },
      map: mapInstance,
      title: "You are here",
    });
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f4f6",
        position: "relative",
      }}
    >
      <div
        ref={mapRef}
        style={{
          width: "80vw",
          height: "80vh",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
          background: "#fff",
        }}
      />
      <button
        onClick={handleLocateMe}
        style={{
          position: "absolute",
          top: "30px",
          right: "60px",
          zIndex: 10,
          padding: "12px 20px",
          borderRadius: "8px",
          background: "linear-gradient(90deg, #2563eb 0%, #38bdf8 100%)",
          color: "#fff",
          fontWeight: 700,
          fontSize: "1rem",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
        }}
      >
        Locate Me
      </button>
    </div>
  );
}