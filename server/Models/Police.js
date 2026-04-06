const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const PoliceSchema = new mongoose.Schema({
  policeId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: ["constable", "sub-inspector", "inspector", "admin"],
    default: "constable",
  },
  station: {
    type: String,
    default: null,
  },

  // 🆕 Contact details (useful for alerts later)
  mobileNo: {
    type: String,
    match: /^[0-9]{10}$/,
    default: null,
  },
  email: {
    type: String,
    match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    default: null,
  },

  createdAt: { type: Date, default: Date.now },
});

// 🔒 Hash password before saving
PoliceSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// 🔑 Hide password in responses
PoliceSchema.set("toJSON", {
  transform: function (doc, ret) {
    delete ret.password;
    return ret;
  },
});

const Police = mongoose.model("Police", PoliceSchema);
module.exports = Police;
