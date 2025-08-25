// schema.js
const mongoose = require("mongoose");

// Define schema
const userPreferencesSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  preferences: {
    theme: {
      type: String,
      enum: ["light", "dark"],
      default: "light"
    },
    language: {
      type: String,
      default: "en"
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      sms: {
        type: Boolean,
        default: false
      }
    }
  }
});

// Create model
const UserPreferences = mongoose.model("UserPreferences", userPreferencesSchema);

// Export model
module.exports = UserPreferences;
