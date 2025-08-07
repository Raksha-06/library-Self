const mongoose = require("mongoose");
const bookDetail = require("./bookDetail");
const userDataModel = require("./userDataModel");
const orderDetail = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  bookId: [
    {
      bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: bookDetail,
        required: true,
      },
      quantity: {
        required: true,
        type: Number,
        min: 1,
      },
    },
  ],

  totalAmount: {
    type: Number,
    required: true,
  },
  shippingDetails: {
    street: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    zip: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    mobileNumber: {
      type: String,
      required: true,
    },
  },
  orderStatus: {
    type: String,
    enum: ["Order incomplete", "Pending", "Shipped", "Delivered", "Completed"],
    default: "Pending",
  },
  orderDate: {
    type: Date,
    default: Date.now,
  },
  trackingNumber: {
    type: String,
    default: null,
  },
  deliveryDate: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});
orderDetail.index({ userId: 1 });
const orderDetails = mongoose.model("orderDetails", orderDetail);
module.exports = orderDetails;
