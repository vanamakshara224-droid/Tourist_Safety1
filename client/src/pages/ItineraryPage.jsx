import React, { useState, useEffect } from "react";
import {
  getTouristProfile,
  addItineraryEntry,
  editItineraryEntry,
  deleteItineraryEntry,
} from "../services/api";

export default function ItineraryPage() {
  const [destinations, setDestinations] = useState([]);
  const [newDestination, setNewDestination] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch logged-in tourist's itinerary on mount
  useEffect(() => {
    async function fetchItinerary() {
      try {
        setLoading(true);
        const profile = await getTouristProfile();
        // profile.itinerary is expected to be an array of { destination }
        const itinerary = Array.isArray(profile.itinerary) ? profile.itinerary : [];
        const extractedDestinations = itinerary.map(entry => entry.destination);
        setDestinations(extractedDestinations);
      } catch (err) {
        console.error("Error loading itinerary:", err);
        setError("Failed to load itinerary.");
      } finally {
        setLoading(false);
      }
    }
    fetchItinerary();
  }, []);

  // Add a destination
  const handleAdd = async () => {
    const destination = newDestination.trim();
    if (!destination) return;

    try {
      await addItineraryEntry(destination);
      setDestinations(prev => [...prev, destination]);
      setNewDestination("");
    } catch (err) {
      alert("Failed to add destination.");
      console.error(err);
    }
  };

  // Save edited destination
  const handleSaveEdit = async (index) => {
    const destination = editValue.trim();
    if (!destination) return;

    try {
      await editItineraryEntry(index, destination);
      const updated = [...destinations];
      updated[index] = destination;
      setDestinations(updated);
      setEditIndex(null);
      setEditValue("");
    } catch (err) {
      alert("Failed to edit destination.");
      console.error(err);
    }
  };

  // Delete destination
  const handleDelete = async (index) => {
    try {
      await deleteItineraryEntry(index);
      setDestinations(prev => prev.filter((_, i) => i !== index));
    } catch (err) {
      alert("Failed to delete destination.");
      console.error(err);
    }
  };

  if (loading) return <p>Loading itinerary...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px", background: "#f9fafb", minHeight: "100vh" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>📍 Itinerary Planner</h1>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter destination"
          value={newDestination}
          onChange={(e) => setNewDestination(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: "10px 15px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Add Destination
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        {destinations.length === 0 ? (
          <p>No destinations added yet.</p>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
            {destinations.map((dest, index) => (
              <div key={index} style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    backgroundColor: "#e5e7eb",
                    borderRadius: "12px",
                    padding: "10px 15px",
                    margin: "5px",
                    minWidth: "150px",
                    textAlign: "center",
                  }}
                >
                  {editIndex === index ? (
                    <>
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        style={{
                          padding: "6px",
                          width: "100%",
                          borderRadius: "6px",
                          border: "1px solid #ccc",
                        }}
                      />
                      <button
                        onClick={() => handleSaveEdit(index)}
                        style={{
                          marginTop: "5px",
                          backgroundColor: "#16a34a",
                          color: "#fff",
                          border: "none",
                          padding: "5px 10px",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        💾 Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span>{dest}</span>
                      <button
                        onClick={() => {
                          setEditIndex(index);
                          setEditValue(dest);
                        }}
                        style={{
                          marginLeft: "8px",
                          backgroundColor: "#f59e0b",
                          color: "#fff",
                          border: "none",
                          padding: "4px 8px",
                          borderRadius: "5px",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        style={{
                          marginLeft: "6px",
                          backgroundColor: "#ef4444",
                          color: "#fff",
                          border: "none",
                          padding: "4px 8px",
                          borderRadius: "5px",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                      >
                        🗑️
                      </button>
                    </>
                  )}
                </div>
                {index < destinations.length - 1 && (
                  <span style={{ fontSize: "1.5rem", margin: "0 10px" }}>➡</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
