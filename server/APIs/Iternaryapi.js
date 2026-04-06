const express = require("express");
const router = express.Router();
const Tourist = require("../Models/Tourist");
const auth = require("../Middlewares/auth"); // your JWT auth middleware

/**
 * @route   GET /api/itinerary
 * @desc    Get authenticated user's itinerary
 * @access  Private
 */
router.get("/", auth, async (req, res) => {
  try {
    const tourist = await Tourist.findById(req.user.id, "itinerary");
    if (!tourist) return res.status(404).json({ message: "User not found" });

    res.json({ itinerary: tourist.itinerary });
  } catch (err) {
    console.error("❌ Error fetching itinerary:", err);
    res.status(500).json({ message: "Server error while fetching itinerary" });
  }
});

/**
 * @route   POST /api/itinerary/add
 * @desc    Add new destination to authenticated user's itinerary
 * @access  Private
 */
router.post("/add", auth, async (req, res) => {
  try {
    const { destination } = req.body;

    if (!destination || destination.trim() === "") {
      return res.status(400).json({ message: "Destination is required" });
    }

    const tourist = await Tourist.findById(req.user.id);
    if (!tourist) return res.status(404).json({ message: "User not found" });

    tourist.itinerary.push({ destination: destination.trim() });
    await tourist.save();

    res.status(201).json({
      message: "Destination added successfully",
      itinerary: tourist.itinerary,
    });
  } catch (err) {
    console.error("❌ Error adding destination:", err);
    res.status(500).json({ message: "Server error while adding destination" });
  }
});

/**
 * @route   PUT /api/itinerary/edit/:index
 * @desc    Edit destination at given index for authenticated user
 * @access  Private
 */
router.put("/edit/:index", auth, async (req, res) => {
  try {
    const { index } = req.params;
    const { destination } = req.body;

    if (!destination || destination.trim() === "") {
      return res.status(400).json({ message: "Destination is required" });
    }

    const idx = parseInt(index, 10);
    if (isNaN(idx) || idx < 0) {
      return res.status(400).json({ message: "Invalid index" });
    }

    const tourist = await Tourist.findById(req.user.id);
    if (!tourist) return res.status(404).json({ message: "User not found" });

    if (idx >= tourist.itinerary.length) {
      return res.status(400).json({ message: "Index out of bounds" });
    }

    tourist.itinerary[idx].destination = destination.trim();
    await tourist.save();

    res.json({ message: "Destination updated successfully", itinerary: tourist.itinerary });
  } catch (err) {
    console.error("❌ Error editing destination:", err);
    res.status(500).json({ message: "Server error while editing destination" });
  }
});

/**
 * @route   DELETE /api/itinerary/delete/:index
 * @desc    Delete destination at given index for authenticated user
 * @access  Private
 */
router.delete("/delete/:index", auth, async (req, res) => {
  try {
    const { index } = req.params;
    const idx = parseInt(index, 10);

    if (isNaN(idx) || idx < 0) {
      return res.status(400).json({ message: "Invalid index" });
    }

    const tourist = await Tourist.findById(req.user.id);
    if (!tourist) return res.status(404).json({ message: "User not found" });

    if (idx >= tourist.itinerary.length) {
      return res.status(400).json({ message: "Index out of bounds" });
    }

    tourist.itinerary.splice(idx, 1);
    await tourist.save();

    res.json({ message: "Destination deleted successfully", itinerary: tourist.itinerary });
  } catch (err) {
    console.error("❌ Error deleting destination:", err);
    res.status(500).json({ message: "Server error while deleting destination" });
  }
});

module.exports = router;
