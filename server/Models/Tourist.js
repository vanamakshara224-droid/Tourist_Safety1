const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const TouristSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true }, // hashed later
  aadharNo: {
    type: String,
    required: true,
    unique: true,
    match: /^[0-9]{12,16}$/
  },
  mobileNo: { type: String, required: true, match: /^[0-9]{10}$/ },
  age: { type: Number, required: true, min: 0, max: 120 },
gender: {
  type: String,
  enum: ["Male", "Female", "Other"],
  required: true,
  set: (v) => v.charAt(0).toUpperCase() + v.slice(1).toLowerCase(),
},

  blockchainId: { type: String, unique: true, sparse: true },
  createdAt: { type: Date, default: Date.now },

  // 🌍 Live location tracking
  location: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null }
  },
  lastLogin: { type: Date, default: null },
  lastLogout: { type: Date, default: null },
  lastActive: { type: Date, default: Date.now },
  isOnline: { type: Boolean, default: false },

  // 📅 Itinerary
  itinerary: [
{
destination: { type: String, required: true, trim: true }
}
],

  // 🚨 Emergency Contacts
  emergencyContacts: [
    {
      name: { type: String, required: true },
      relation: { type: String },
      mobileNo: { type: String, required: true, match: /^[0-9]{10}$/ }
    }
  ],

  // 🆕 Digital Tourist ID (Blockchain Anchoring)
  dtid: { type: String, unique: true, sparse: true },
  dtidHash: { type: String },
  validFrom: { type: Date },
  validTo: { type: Date },
  revoked: { type: Boolean, default: false },

  lastEmergency: {
  latitude: Number,
  longitude: Number,
  accuracy: Number,
  timestamp: Date,
  emergencyType: String,
},

incidents: [
  {
    id: Number,
    type: String,
    location: String,
    status: { type: String, default: "reported" },
    timestamp: Date,
  },
],


});

// 🔒 Hash password before saving
TouristSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model("Tourist", TouristSchema);