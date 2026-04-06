import axios from "axios";

// ===============================
// 🔧 Base Setup
// ===============================
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ✅ Attach JWT token to requests (for protected routes)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ===============================
// 🧍 TOURIST AUTHENTICATION
// ===============================
export async function registerTourist(data) {
  try {
    const res = await api.post("/tourists/register", data);
    return res.data;
  } catch (err) {
    console.error("❌ Tourist registration failed:", err);
    throw err.response?.data || err;
  }
}

export async function loginTourist(data) {
  try {
    const res = await api.post("/tourists/login", data);
    const token = res.data.token;
    if (token) localStorage.setItem("token", token);
    return res.data;
  } catch (err) {
    console.error("❌ Tourist login failed:", err);
    throw err.response?.data || err;
  }
}

export async function getTouristProfile() {
  try {
    const res = await api.get("/tourists/me");
    return res.data;
  } catch (err) {
    console.error("❌ Fetching tourist profile failed:", err);
    throw err.response?.data || err;
  }
}

// ===============================
// 👮 POLICE AUTHENTICATION
// ===============================
export async function registerPolice(data) {
  try {
    const res = await api.post("/police/register", data);
    return res.data;
  } catch (err) {
    console.error("❌ Police registration failed:", err);
    throw err.response?.data || err;
  }
}

export async function loginPolice(data) {
  try {
    const res = await api.post("/police/login", data);
    const token = res.data.token;
    if (token) localStorage.setItem("token", token);
    return res.data;
  } catch (err) {
    console.error("❌ Police login failed:", err);
    throw err.response?.data || err;
  }
}

export async function getPoliceDashboard() {
  try {
    const res = await api.get("/police/dashboard");
    return res.data;
  } catch (err) {
    console.error("❌ Fetching police dashboard failed:", err);
    throw err.response?.data || err;
  }
}

export async function getAllTourists() {
  try {
    const res = await api.get("/police/tourists");
    return res.data;
  } catch (err) {
    console.error("❌ Fetching all tourists failed:", err);
    throw err.response?.data || err;
  }
}

export async function deleteTourist(id) {
  try {
    const res = await api.delete(`/police/tourists/${id}`);
    return res.data;
  } catch (err) {
    console.error(`❌ Deleting tourist with ID ${id} failed:`, err);
    throw err.response?.data || err;
  }
}

// ===============================
// 🗺️ ITINERARY (Tourist - JWT Protected)
// ===============================
export async function addItineraryEntry(destination) {
  try {
    const res = await api.post("/tourists/add-itinerary", { destination });
    return res.data;
  } catch (err) {
    console.error("❌ Adding itinerary entry failed:", err);
    throw err.response?.data || err;
  }
}

export async function editItineraryEntry(index, destination) {
  try {
    const res = await api.put(`/tourists/edit-itinerary/${index}`, { destination });
    return res.data;
  } catch (err) {
    console.error("❌ Editing itinerary entry failed:", err);
    throw err.response?.data || err;
  }
}

export async function deleteItineraryEntry(index) {
  try {
    const res = await api.delete(`/tourists/delete-itinerary/${index}`);
    return res.data;
  } catch (err) {
    console.error("❌ Deleting itinerary entry failed:", err);
    throw err.response?.data || err;
  }
}

// ===============================
// 🚨 EMERGENCY (JWT Protected)
// ===============================
export async function sendEmergencyAlert(emergencyData) {
  try {
    const res = await api.post("/emergency", emergencyData);
    return res.data;
  } catch (err) {
    console.error("❌ Emergency alert failed:", err);
    throw err.response?.data || err;
  }
}

// ===============================
// 🚨 INCIDENT REPORTING (Public)
// ===============================
export async function reportIncident(data) {
  try {
    const res = await api.post("/incidents", data);
    return res.data;
  } catch (err) {
    console.error("❌ Incident reporting failed:", err);
    throw err.response?.data || err;
  }
}

// ===============================
// 🚪 LOGOUT (Clear Token)
// ===============================
export function logoutUser() {
  localStorage.removeItem("token");
}

export default api;
