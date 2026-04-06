const express = require("express");
const router = express.Router();
const Tourist = require("../Models/Tourist");

// ✅ POST /api/incidents  — Public (no authTourist)
router.post("/", async (req, res) => {
  try {
    const { type, location, username } = req.body;

    if (!type || !location)
      return res.status(400).json({ message: "Type and location are required" });

    // optional: link incident to tourist if username is provided
    let relatedTourist = null;
    if (username) {
      relatedTourist = await Tourist.findOne({ username });
    }

    const incident = {
      id: Date.now(),
      type,
      location,
      status: "reported",
      timestamp: new Date(),
    };

    // if tourist found, store incident inside their record too
    if (relatedTourist) {
      relatedTourist.incidents = relatedTourist.incidents || [];
      relatedTourist.incidents.push(incident);
      await relatedTourist.save();
    }

    res.status(201).json({
      message: "Incident submitted successfully",
      incident,
    });
  } catch (err) {
    console.error("Incident error:", err);
    res.status(500).json({ message: "Error submitting incident" });
  }
});

// ✅ GET /api/incidents — optional: public or can show all
router.get("/", async (req, res) => {
  try {
    // If you want to show all incidents from all tourists:
    const allTourists = await Tourist.find({}, "username incidents");
    const incidents = allTourists.flatMap((t) =>
      (t.incidents || []).map((i) => ({
        ...i,
        username: t.username,
      }))
    );

    res.status(200).json({ incidents });
  } catch (err) {
    console.error("Incident fetch error:", err);
    res.status(500).json({ message: "Error fetching incidents" });
  }
});

module.exports = router;
