// middlewares/authTourist.js
const jwt = require("jsonwebtoken");
const Tourist = require("../Models/Tourist");

module.exports = async function (req, res, next) {
  try {
    const authHeader = req.header("Authorization");
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.replace("Bearer ", "");
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const tourist = await Tourist.findById(decoded.id);
    if (!tourist) return res.status(404).json({ message: "Tourist not found" });

    req.tourist = tourist;
    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
