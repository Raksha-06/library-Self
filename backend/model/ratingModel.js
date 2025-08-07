const mongoose = require("mongoose");
const userDataModel = require("./userDataModel");
const bookDetail = require("./bookDetail");
const ratingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: userDataModel },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: bookDetail },
  rating: { type: Number, min: 0, max: 5 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Rating", ratingSchema);
