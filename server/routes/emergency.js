// routes/Emergency.js
const express = require("express");
const Tourist = require("../Models/Tourist");
const authTourist = require("../Middlewares/authMiddleware");

const router = express.Router();

router.post("/", authTourist, async (req, res) => {
  try {
    const userId = req.tourist.id;
    const { location } = req.body;

    const updatedTourist = await Tourist.findByIdAndUpdate(
      userId,
      {
        lastEmergency: new Date(),
        location: location || "Unknown",
      },
      { new: true }
    );

    res.status(200).json({ message: "Emergency alert sent!", tourist: updatedTourist });
  } catch (err) {
    console.error("Emergency alert error:", err.message);
    res.status(500).json({ message: "Error sending emergency alert", error: err.message });
  }
});

module.exports = router;
