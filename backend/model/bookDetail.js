const mongoose = require("mongoose");
const bookSchema = mongoose.Schema(
  {
    title: {
      type: "String",
      required: true,
      trim: true,
    },
    author: {
      type: "String",
      required: true,
      trim: true,
    },
    publication: { type: "String", required: true, trim: true },
    yrPublish: {
      type: Number, // e.g., 2024
      required: true,
    },
    genre: {
      type: String,
      required: true, // Genre is required
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    stock: {
      type: Number,
      required: true, // Stock is required
      min: 0, // Stock can't be negative
    },
    imageUrl: {
      type: String, // To store the image URL of the book cover
      trim: true,
    },
    isbn: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      match: [/^(?:\d{10}|\d{13})$/, "Invalid ISBN format"], // Validates ISBN-10 or ISBN-13 format
    },
    //isbn: The ISBN (International Standard Book Number) of the book. It must be unique across all books.
    rentalStatus: {
      type: String,
      enum: ["no", "yes"], // Three types of rental options
      required: true,
    },
    rentalAmountPerDay: {
      type: Number,
      required: function () {
        // rentalAmount is required only if rentalStatus is not "no"
        return this.rentalStatus !== "no";
      },
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 0, // Default value is 0 if not provided
    },

    // Add purchase cost field
    purchaseCost: {
      type: Number,
      required: true, // Assuming purchase cost is required for each book
    },
    // isAvailableForRental: {
    //   type: Boolean,
    //   default: function () {
    //     return this.rentalStatus !== "no"; // Available only if it's rentable
    //   },
    // },
  },
  { timestamps: true }
);

const bookDetail = mongoose.model(
  "bookDetail",
  bookSchema,
  "bookDetailsCollection"
);
module.exports = bookDetail;
