// index.js
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

// ===== Import Routes =====
const touristRoutes = require("./APIs/Touristapi");
const policeRoutes = require("./APIs/Policeapi");
const emergencyRoutes = require("./APIs/Emergencyapi");
const itineraryRoutes = require("./APIs/Iternaryapi");
const incidentRoutes = require("./routes/IncidentApi"); // ✅ make sure file exists under /APIs

const app = express();

// ===== Middleware =====

// Parse JSON & URL-encoded requests safely
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Secure cookie handling
app.use(cookieParser());

// Logs for debugging
app.use(morgan("dev"));



// CORS setup for frontend (React)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ===== Health Check Routes =====
app.get("/", (req, res) => res.send("🌍 API is running..."));
app.get("/health", (req, res) => res.json({ status: "ok", uptime: process.uptime() }));

// ===== Mount Routes =====
app.use("/api/tourists", touristRoutes);
app.use("/api/police", policeRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/itinerary", itineraryRoutes);
app.use("/api/incidents", incidentRoutes);

// ===== Handle Invalid Routes =====
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});


// ===== MongoDB Connection =====
const startServer = async () => {
  try {
    mongoose.set("strictQuery", false);
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected");

    // Optional: Start cron jobs
    try {
      const startCronJobs = require("./cron");
      if (typeof startCronJobs === "function") {
        startCronJobs();
        console.log("⏱ Cron jobs started");
      }
    } catch (err) {
      console.warn("⚠ Cron jobs not started:", err.message);
    }

    // Start server
    const PORT = process.env.PORT || 5000;
    const server = app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );

    // Graceful shutdown
    process.on("SIGINT", async () => {
      console.log("🛑 SIGINT received — shutting down gracefully...");
      server.close();
      await mongoose.disconnect();
      process.exit(0);
    });
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  }
};

// ===== Start App =====
startServer();
