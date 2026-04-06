const jwt = require("jsonwebtoken");
const Police = require("../Models/Police");

const authPolice = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const police = await Police.findById(decoded.id).select("-password");
    if (!police) return res.status(401).json({ message: "Unauthorized" });

    req.police = police;
    next();
  } catch (err) {
    res.status(401).json({ message: "Token invalid or expired", error: err.message });
  }
};

module.exports = authPolice;
