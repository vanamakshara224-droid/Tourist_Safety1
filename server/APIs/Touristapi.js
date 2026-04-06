const express = require("express");
const Tourist = require("../Models/Tourist");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const authTourist = require("../Middlewares/authTourist");
const crypto = require("crypto");
const blockchain = require("../services/blockchain"); // new helper
const Touristapi = express.Router();
const authMiddleware = require("../Middlewares/authMiddleware");
/**
 * @route   POST /api/tourists/register
 * @desc    Register a new tourist
 * @access  Public
 */
Touristapi.post("/register", async (req, res) => {
  try {
    const { username, password, mobileNo, age, gender, aadharNo } = req.body;

    // ✅ Validate input
    if (!username || !password || !mobileNo || !age || !gender || !aadharNo) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Check if tourist already exists
    const existingTourist = await Tourist.findOne({
      $or: [{ username }, { aadharNo }]
    });
    if (existingTourist) {
      return res.status(400).json({ message: "Tourist already registered" });
    }

    // ✅ Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // ✅ Create tourist
    const tourist = new Tourist({
      username,
      password: hashedPassword,
      mobileNo,
      age,
      gender,
      aadharNo,
      isOnline: false,
      location: { lat: null, lng: null }
    });

    await tourist.save();

    res.status(201).json({
      message: "Tourist registered successfully ✅",
      touristId: tourist._id
    });
  } catch (err) {
    console.error("❌ Error in /register:", err.message);
    res.status(500).json({ message: "Error registering tourist", error: err.message });
  }
});

/**
 * @route   POST /api/tourists/login
 * @desc    Authenticate tourist & get token
 * @access  Public
 */
Touristapi.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const tourist = await Tourist.findOne({ username });
    if (!tourist) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, tourist.password);


    // sign JWT
    const token = jwt.sign({ id: tourist._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      tourist: {
        id: tourist._id,
        username: tourist.username,
        mobileNo: tourist.mobileNo,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


/**
 * @route   POST /api/tourists/logout
 * @desc    Tourist logout
 * @access  Private
 */
Touristapi.post("/logout", authTourist, async (req, res) => {
  try {
    req.tourist.isOnline = false;
    req.tourist.lastLogout = new Date();
    await req.tourist.save();

    res.json({ message: "Logout successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * @route   POST /api/tourists/update-location
 * @desc    Update tourist live location
 * @access  Private
 */
Touristapi.post("/update-location", authTourist, async (req, res) => {
  try {
    const { lat, lng } = req.body;
    req.tourist.location = { lat, lng };
    req.tourist.lastActive = new Date();
    await req.tourist.save();

    res.json({ message: "Location updated 📍", location: req.tourist.location });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * @route   POST /api/tourists/add-itinerary
 * @desc    Add itinerary entry
 * @access  Private
 */
// or wherever your model is
Touristapi.post("/add-itinerary", authTourist, async (req, res) => {
  try {
    const userId = req.tourist._id;
    const { destination } = req.body;

    if (!destination) {
      return res.status(400).json({ message: "Destination is required" });
    }

    // No need to re-fetch the tourist since you already have it from middleware
    req.tourist.itinerary.push({ destination });
    await req.tourist.save();

    res.json({ message: "Itinerary added", itinerary: req.tourist.itinerary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});



/**
 * @route   PUT /api/tourists/edit-itinerary/:index
 * @desc    Edit itinerary entry at a given index
 * @access  Private
 */
Touristapi.put("/edit-itinerary/:index", authTourist, async (req, res) => {
  try {
    const { index } = req.params;
    const { date, place, notes } = req.body;

    if (index < 0 || index >= req.tourist.itinerary.length) {
      return res.status(400).json({ message: "Invalid itinerary index" });
    }

    // Update fields if provided
    if (date !== undefined) req.tourist.itinerary[index].date = date;
    if (place !== undefined) req.tourist.itinerary[index].place = place;
    if (notes !== undefined) req.tourist.itinerary[index].notes = notes;

    req.tourist.lastActive = new Date();
    await req.tourist.save();

    res.json({ message: "Itinerary updated ✅", itinerary: req.tourist.itinerary });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * @route   DELETE /api/tourists/delete-itinerary/:index
 * @desc    Delete itinerary entry at a given index
 * @access  Private
 */
Touristapi.delete("/delete-itinerary/:index", authTourist, async (req, res) => {
  try {
    const { index } = req.params;

    if (index < 0 || index >= req.tourist.itinerary.length) {
      return res.status(400).json({ message: "Invalid itinerary index" });
    }

    // Remove the itinerary item at index
    req.tourist.itinerary.splice(index, 1);

    req.tourist.lastActive = new Date();
    await req.tourist.save();

    res.json({ message: "Itinerary entry deleted ✅", itinerary: req.tourist.itinerary });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});



/**
 * @route   POST /api/tourists/add-emergency-contact
 * @desc    Add emergency contact
 * @access  Private
 */
Touristapi.post("/add-emergency-contact", authTourist, async (req, res) => {
  try {
    const { name, relation, mobileNo } = req.body;
    req.tourist.emergencyContacts.push({ name, relation, mobileNo });
    req.tourist.lastActive = new Date();
    await req.tourist.save();

    res.json({
      message: "Emergency contact added 🚨",
      emergencyContacts: req.tourist.emergencyContacts
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * @route   GET /api/tourists/me
 * @desc    Get logged in tourist profile
 * @access  Private
 */
Touristapi.get("/me", authTourist, async (req, res) => {
  try {
    res.json(req.tourist);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
/**
 * @route   POST /api/tourists/issue-dtid
 * @desc    Issue a blockchain-anchored Digital Tourist ID
 * @access  Private
 */
Touristapi.post("/issue-dtid", authTourist, async (req, res) => {
  try {
    const { validFrom, validTo } = req.body;

    // ✅ Correct way to build DTID with backticks
    const dtid =`DTID-${req.tourist._id}-${Date.now()}`

    // Prepare payload
    const payload = {
      dtid: dtid,
      username: req.tourist.username,
      aadharHash: crypto
        .createHash("sha256")
        .update(req.tourist.aadharNo + process.env.SALT_SECRET)
        .digest("hex"),
      itinerary: req.tourist.itinerary,
      emergencyContacts: req.tourist.emergencyContacts,
      validFrom,
      validTo
    };

    // Encrypt payload (basic example)
    const key = crypto.randomBytes(32);
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
    let encrypted = cipher.update(JSON.stringify(payload), "utf8", "hex");
    encrypted += cipher.final("hex");

    const payloadHash = crypto.createHash("sha256").update(encrypted).digest("hex");

    // Save in DB
    req.tourist.dtid = dtid;
    req.tourist.dtidHash = payloadHash;
    req.tourist.validFrom = validFrom;
    req.tourist.validTo = validTo;
    req.tourist.revoked = false;
    await req.tourist.save();

    // Call blockchain (mocked or real)
    await blockchain.registerHash(dtid, payloadHash, validTo);

    res.json({
      message: "Digital Tourist ID issued ✅",
      dtid,
      dtidHash: payloadHash,
      validFrom,
      validTo
    });
  } catch (err) {
    res.status(500).json({ message: "Error issuing DTID", error: err.message });
  }
});
/**
 * @route   POST /api/tourists/verify-dtid
 * @desc    Verify DTID against blockchain
 * @access  Public
 */
Touristapi.post("/verify-dtid", async (req, res) => {
  try {
    const { dtid, payloadHash } = req.body;

    const isValid = await blockchain.verifyHash(dtid, payloadHash);
    res.json({ dtid, isValid });
  } catch (err) {
    res.status(500).json({ message: "Error verifying DTID", error: err.message });
  }
});

/**
 * @route   POST /api/tourists/revoke-dtid
 * @desc    Revoke tourist’s DTID
 * @access  Private
 */
Touristapi.post("/revoke-dtid", authTourist, async (req, res) => {
  try {
    req.tourist.revoked = true;
    await req.tourist.save();

    await blockchain.revokeHash(req.tourist.dtid);
    res.json({ message: "DTID revoked 🚫", dtid: req.tourist.dtid });
  } catch (err) {
    res.status(500).json({ message: "Error revoking DTID", error: err.message });
  }
});


// Register blockchain ID for a tourist
Touristapi.post("/register-blockchain", authMiddleware, async (req, res) => {
  try {
    const { dtid, hash, validTo } = req.body;

    await blockchain.registerHash(dtid, hash, validTo);

    // also store blockchainId in MongoDB Tourist model
    await Tourist.findByIdAndUpdate(req.tourist._id, { blockchainId: dtid });

    res.json({ success: true, message: "Blockchain ID registered", dtid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = Touristapi;
