import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ItineraryPage from "./pages/ItineraryPage";
import MapPage from "./pages/MapPage";
import Profile from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import PoliceLoginPage from "./pages/PoliceLogin";
import PoliceRegisterPage from "./pages/PoliceRegisterPage";
import PoliceDashboard from "./pages/PoliceDashboard";
import EmergenciesPage from "./pages/EmergenciesPage"; // import Emergencies page
import Layout from "./layouts/Layout";

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/policelogin" element={<PoliceLoginPage />} />
      <Route path="/police/register" element={<PoliceRegisterPage />} />

      {/* Police dashboard routes with nested route for emergencies */}
      <Route path="/policedashboard" element={<PoliceDashboard />}>
        {/* Nested route */}
        <Route path="emergencies" element={<EmergenciesPage />} />
      </Route>

      {/* Tourist authenticated routes */}
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/itinerary" element={<ItineraryPage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}
