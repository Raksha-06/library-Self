const mongoose = require("mongoose");
const { Schema } = mongoose;
import userDataModel from "./userDataModel";

// Notification Schema
const notificationSchema = new Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: userDataModel, // Reference to the User model
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: ["new-message", "payment-reminder", "book-rental", "system-alert"],
  },
  message: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  read: {
    type: Boolean,
    default: false, // Default is unread
  },
  extraData: {
    type: Schema.Types.Mixed, // Can store additional data (e.g., links, book details)
    default: {},
  },
});

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;
