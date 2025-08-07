// // routes/books.js (or wherever you define routes)
// const express = require("express");
// const router = express.Router();
// const mongoose = require("mongoose");
// const Book = require("../models/Book"); // replace with your actual model path

// // POST /api/books/batch
// const sendBookDetails = async (req, res) => {
//   try {
//     const { ids } = req.body;

//     if (!Array.isArray(ids) || ids.length === 0) {
//       return res.status(400).json({ error: "Book IDs array is required." });
//     }

//     // Convert to ObjectId
//     const objectIds = ids.map(id => new mongoose.Types.ObjectId(id));

//     // Fetch only specific fields
//     const books = await Book.find(
//       { _id: { $in: objectIds } },
//       {
//         _id: 1,
//         title: 1,
//         author: 1,
//         publication: 1,
//         yrPublish: 1,
//         genre: 1,
//         description: 1,
//         stock: 1,
//         imageUrl: 1,
//         isbn: 1,
//         rentalStatus: 1,
//         rentalAmountPerDay: 1,
//         rating: 1,
//         purchaseCost: 1
//       }
//     );

//     res.status(200).json(books);
//   } catch (error) {
//     console.error("Error fetching books:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// module.exports = { sendBookDetails };
