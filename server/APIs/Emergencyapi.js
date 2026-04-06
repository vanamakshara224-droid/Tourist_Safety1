const express = require("express");
const router = express.Router();
const Tourist = require("../Models/Tourist");
const authTourist = require("../Middlewares/authTourist");

/**
 * @route   POST /api/emergency
 * @desc    Panic button alert - stores alert & notifies police
 * @access  Private (tourist only)
 */
router.post("/", authTourist, async (req, res) => {
  try {
    const { latitude, longitude, accuracy, timestamp, emergencyType } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: "Latitude and longitude are required" });
    }

    // Save panic info inside tourist profile
    req.tourist.lastEmergency = {
      latitude,
      longitude,
      accuracy,
      timestamp: timestamp || new Date(),
      emergencyType,
    };

    await req.tourist.save();

    // TODO: Notify police dashboard via WebSocket or MQTT in future
    res.json({
      message: "🚨 Emergency alert stored successfully",
      data: req.tourist.lastEmergency,
    });
  } catch (err) {
    res.status(500).json({ message: "Error handling emergency", error: err.message });
  }
});

module.exports = router;
