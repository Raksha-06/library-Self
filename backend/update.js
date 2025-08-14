const bookDetail = require("./model/bookDetail"); // Import your book model
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const userModel = require("./model/userDataModel");

dotenv.config({ path: "./config.env" });
const db = process.env.DATABASE_CONNECTION_STRING.replace(
  "<password>",
  process.env.DATABASE_PASSWORD
);

// Connect to the database
mongoose
  .connect(db)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.error("Not able to connect with database", err);
  });

// const updateBooks = async () => {
//   try {
//     // Update all books that do not have a rating and set the purchase cost to 200
//     const result = await bookDetail.updateMany(
//       {
//         $or: [
//           { rating: { $exists: false } }, // Find books where rating doesn't exist
//           { rating: null }, // Or rating is null
//         ],
//       },
//       {
//         $set: {
//           rating: 4.5, // Set rating to 4.5
//           purchaseCost: 200, // Set purchase cost to 200
//         },
//       }
//     );

//     console.log(`Successfully updated ${result.nModified} books.`);
//   } catch (err) {
//     console.error("Error updating books:", err);
//   }
// };

// // Run the updateBooks function
// updateBooks();
// const updateTimestamps = async () => {
//   try {
//     const books = await bookDetail.find(); // Find all books

//     // Update createdAt and updatedAt fields for each book
//     for (const book of books) {
//       if (!book.createdAt) {
//         // Set createdAt to the current date if it doesn't exist
//         book.createdAt = new Date();
//       }

//       if (!book.updatedAt) {
//         // Set updatedAt to the current date if it doesn't exist
//         book.updatedAt = new Date();
//       }

//       // Save the updated book document
//       await book.save();
//       console.log(`Updated timestamps for book: ${book.title}`);
//     }

//     console.log("Timestamps updated successfully!");
//   } catch (error) {
//     console.error("Error updating timestamps:", error);
//   } finally {
//     mongoose.disconnect(); // Disconnect from the database after updating
//   }
// };

// updateTimestamps();
const updateUser = async () => {
  console.log("Starting orders migration...");

  try {
    const result = await userModel.updateMany(
      {}, // No filter — apply to all users
      [
        {
          $set: {
            orders: {
              $map: {
                input: "$orders",
                as: "order",
                in: {
                  $cond: [
                    { $and: [ { $ne: ["$$order", null] }, { $type: "$$order" }, { $gte: [{ $type: "$$order" }, "object"] } ] },
                    "$$order.orderId",
                    "$$order"
                  ]
                }
              }
            }
          }
        }
      ]
    );

    console.log("✅ Migration complete:", result);
  } catch (err) {
    console.error("❌ Migration error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
};

updateUser();

