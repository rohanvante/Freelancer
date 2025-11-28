// backend/src/models/User.js  (CommonJS)
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Login password (hashed)
    passwordHash: {
      type: String,
      required: true,
    },

    // User role: freelancer or client
    role: {
      type: String,
      enum: ["freelancer", "client"],
      default: "freelancer",
    },

    // Resume upload path
    resumePath: {
      type: String,
      default: "",
    },

    // AI extracted skills
    extractedSkills: {
      type: [String],
      default: [],
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Remove sensitive fields when sending user data
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model("User", userSchema);
