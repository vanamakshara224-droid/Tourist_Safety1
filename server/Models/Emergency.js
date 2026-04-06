const mongoose = require("mongoose");

const EmergencySchema = new mongoose.Schema({
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  accuracy: { type: Number, default: null },
  emergencyType: { type: String, default: "panic_button" },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Emergency", EmergencySchema);