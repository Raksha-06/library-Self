// const mongoose = require("mongoose");
const stripe = require("stripe")(
  "sk_test_51QqwsbAGeV6F1Et8LXx8orVM17aIdx5r0PEC5PbWwUcxAR38kcQJ3CiEc9okk3323PYzAWoHVt8wBrwnIrvl1nfR00FNzG7gE8"
);
// const Book = require("../model/bookDetail");
// const catchAsync = require("../utils/catchAsync");
// const AppError = require("../utils/ErrorHandler");
// const Order = require("../model/orderDetails");
// const userModel = require("../model/userDataModel");

// exports.checkout = catchAsync(async (req, res, next) => {
//   const userId = req.user._id;
//   let amount = 0;
//   console.log("hi from payment.js");

//   // Calculate amount for rent and orders
//   if (req.body.rentDetails) amount += req.body.rentDetails.amount;
//   if (req.body.orderDetails) amount += req.body.orderDetails.amount;

//   const rentDetails = req.body.rentDetails?.bookIdQnt || {};
//   const orderDetails = req.body.orderDetails?.bookIdQnt || {};
//   console.log(req.body);
//   let shippingDetails;
//   if (orderDetails && req.body.shippingDetails) {
//     shippingDetails = req.body.shippingDetails || null;
//   }

//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     let orderId;
//     // Step 1: Create Order if there are order details
//     if (orderDetails && shippingDetails) {
//       const orderItems = Object.entries(orderDetails).map(
//         ([bookId, quantity]) => {
//           return {
//             bookId: bookId, // Convert bookId to ObjectId
//             quantity: quantity, // Use the quantity from the order
//           };
//         }
//       );

//       const newOrder = new Order({
//         userId: userId,
//         bookId: orderItems,
//         totalAmount: amount,
//         shippingDetails: shippingDetails,
//         orderStatus: "Pending", // Default order status
//       });

//       await newOrder.save({ session }); // Save order in the same transaction
//       console.log("New order created with shipping details.");
//       orderId = newOrder._id;
//     }

//     // Step 2: Update stock for ordered books
//     for (const bookId of Object.keys(orderDetails)) {
//       const quantityOrdered = orderDetails[bookId];
//       const book = await Book.findById(bookId).session(session);
//       if (!book) {
//         throw new Error(`Book with ID ${bookId} not found`);
//       }
//       if (book.stock < quantityOrdered) {
//         throw new Error(
//           `Insufficient stock for book: ${book.title}. Available stock: ${book.stock}`
//         );
//       }
//       book.stock -= quantityOrdered;
//       await book.save({ session });

//       await userModel.findOneAndUpdate(
//         { _id: userId },
//         {
//           $push: {
//             orders: {
//               bookId: bookId,
//               orderId: orderId,
//             },
//           },
//           $pull: { inOrder: bookId },
//         },
//         { new: true, session: session }
//       );
//       console.log("sucessfully updated orders in usermodel");
//     }

//     // Step 3: Process Rental Books
//     for (const bookId in rentDetails) {
//       const rentalDays = rentDetails[bookId]; // Rental days for the book
//       const book = await Book.findById(bookId).session(session);
//       if (!book) continue;

//       const rentedAmount = book.rentalAmountPerDay * rentalDays;
//       const rentalDate = new Date(Date.now());
//       const expiryDate = new Date(rentalDate);
//       expiryDate.setDate(expiryDate.getDate() + rentalDays);
//       const user = await userModel.findById(userId).session(session);
//       if (!user) {
//         console.error("User not found");
//         return;
//       }
//       const existingRentalIndex = user.rentals.findIndex(
//         (rental) => rental.book.toString() === bookId.toString()
//       );
//       if (existingRentalIndex != -1) {
//         const existingRental = user.rentals[existingRentalIndex];
//         existingRental.expiryDate.setDate(
//           existingRental.expiryDate.getDate() + rentalDays
//         );
//         existingRental.rentedAmount += rentedAmount;
//         await userModel.findOneAndUpdate(
//           { _id: userId },
//           {
//             $set: {
//               [`rentals.${existingRentalIndex}.expiryDate`]:
//                 existingRental.expiryDate,
//               [`rentals.${existingRentalIndex}.rentedAmount`]:
//                 existingRental.rentedAmount,
//             },
//           },
//           { new: true, session: session }
//         );
//       } else {
//         await userModel.findOneAndUpdate(
//           { _id: userId },
//           {
//             $push: {
//               rentals: {
//                 book: bookId,
//                 rentalDate: rentalDate,
//                 expiryDate: expiryDate,
//                 rentedAmount: rentedAmount,
//               },
//             },
//             $pull: { inRental: bookId },
//           },
//           { new: true, session: session }
//         );
//       }
//     }

//     const lineItems = [
//       {
//         price_data: {
//           currency: "usd",
//           product_data: { name: "Purchased and rented books" },
//           unit_amount: amount * 100,
//         },
//         quantity: 1,
//       },
//     ];

//     const stripeSession = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       mode: "payment",
//       success_url: `${req.protocol}://${req.get(
//         "host"
//       )}/api/libraryself/user/payment-success?session_id={CHECKOUT_SESSION_ID}`,
//       cancel_url: `${req.protocol}://${req.get(
//         "host"
//       )}/libraryself/payment/cancelled`,
//       customer_email: req.user.email,
//       client_reference_id: userId.toString(),
//       line_items: lineItems,
//       metadata: {
//         rentedBooks: JSON.stringify(rentDetails),
//         orderedBooks: JSON.stringify(orderDetails),
//       },
//     });

//     // Step 5: Commit the transaction after Stripe session creation
//     await session.commitTransaction();

//     res.status(200).json({
//       status: "success",
//       sessionId: stripeSession.id,
//       session: stripeSession,
//       amount,
//     });

//     // End the session
//     session.endSession();
//   } catch (error) {
//     // Rollback the transaction if an error occurs
//     await session.abortTransaction();
//     session.endSession();

//     console.error("Error in payment process:", error);
//     return next(
//       new AppError("Failed to process the payment. Please try again.", 500)
//     );
//   }
// });
const Book = require("../model/bookDetail");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/ErrorHandler");
const Order = require("../model/orderDetails");
const userModel = require("../model/userDataModel");
const mongoose = require("mongoose");
exports.checkout = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  let amount = 0;
  console.log("hi from payment.js");

  // Calculate amount for rent and orders
  if (req.body.rentDetails) amount += req.body.rentDetails.amount;
  if (req.body.orderDetails) amount += req.body.orderDetails.amount;

  const rentDetails = req.body.rentDetails?.bookIdQnt || {};
  const orderDetails = req.body.orderDetails?.bookIdQnt || {};
  console.log("hiiiii payment sec1"+req.body);

  let shippingDetails;
  if (orderDetails && req.body.shippingDetails) {
    shippingDetails = req.body.shippingDetails || null;
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    let orderId;

    // Step 1: Create Order if there are order details
    if (orderDetails && shippingDetails) {
      const orderItems = Object.entries(orderDetails).map(
        ([bookId, quantity]) => {
          return {
            bookId: bookId, // Convert bookId to ObjectId
            quantity: quantity, // Use the quantity from the order
          };
        }
      );

      const newOrder = new Order({
        userId: userId,
        bookId: orderItems,
        totalAmount: amount,
        shippingDetails: shippingDetails,
        orderStatus: "Pending", // Default order status
      });

      await newOrder.save({ session }); // Save order in the same transaction
      console.log("New order created with shipping details.");
      orderId = newOrder._id;
    }

    // Step 2: Update stock for ordered books
    for (const bookId of Object.keys(orderDetails)) {
      const quantityOrdered = orderDetails[bookId];
      const book = await Book.findById(bookId).session(session);
      if (!book) {
        throw new Error(`Book with ID ${bookId} not found`);
      }
      if (book.stock < quantityOrdered) {
        throw new Error(
          `Insufficient stock for book: ${book.title}. Available stock: ${book.stock}`
        );
      }
      book.stock -= quantityOrdered;
      await book.save({ session });

      await userModel.findOneAndUpdate(
        { _id: userId },
        {
          $push: {
            orders: {
              bookId: bookId,
              orderId: orderId,
            },
          },
          $pull: { inOrder: bookId },
        },
        { new: true, session: session }
      );
      console.log("Successfully updated orders in user model");
    }

    // Step 3: Process Rental Books
    for (const bookId in rentDetails) {
      const rentalDays = rentDetails[bookId]; // Rental days for the book
      const book = await Book.findById(bookId).session(session);
      if (!book) continue;

      const rentedAmount = book.rentalAmountPerDay * rentalDays;
      const rentalDate = new Date(Date.now());
      // const expiryDate = new Date(rentalDate);
      // expiryDate.setDate(expiryDate.getDate() + rentalDays);
      const user = await userModel.findById(userId).session(session);
      if (!user) {
        console.error("User not found");
        return;
      }

      const existingRentalIndex = user.rentals.findIndex(
        (rental) => rental.book.toString() === bookId.toString()
      );
      if (existingRentalIndex !== -1) {
        const existingRental = user.rentals[existingRentalIndex];
        console.log(existingRental.expiryDate, rentalDays);
        const millisecondsInOneDay = 24 * 60 * 60 * 1000;
        const expiryDate = new Date(
          existingRental.expiryDate.getTime() +
            rentalDays * millisecondsInOneDay
        );
        console.log(expiryDate);
        await userModel.findOneAndUpdate(
          { _id: userId },
          {
            $set: {
              [`rentals.${existingRentalIndex}.expiryDate`]: expiryDate,
              [`rentals.${existingRentalIndex}.rentedAmount`]:
                existingRental.rentedAmount,
            },
            $pull: { inRental: bookId },
          },
          { new: true, session: session }
        );
      } else {
        const expiryDate = new Date(rentalDate);
        expiryDate.setDate(expiryDate.getDate() + rentalDays);
        await userModel.findOneAndUpdate(
          { _id: userId },
          {
            $push: {
              rentals: {
                book: bookId,
                rentalDate: rentalDate,
                expiryDate: expiryDate,
                rentedAmount: rentedAmount,
              },
            },
            $pull: { inRental: bookId },
          },
          { new: true, session: session }
        );
      }
    }

    const lineItems = [
      {
        price_data: {
          currency: "usd",
          product_data: { name: "Purchased and rented books" },
          unit_amount: amount * 100,
        },
        quantity: 1,
      },
    ];

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      success_url: `${req.protocol}://${req.get(
        "host"
      )}/api/libraryself/user/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.protocol}://${req.get(
        "host"
      )}/libraryself/payment/cancelled`,
      customer_email: req.user.email,
      client_reference_id: userId.toString(),
      line_items: lineItems,
      metadata: {
        rentedBooks: JSON.stringify(rentDetails),
        orderedBooks: JSON.stringify(orderDetails),
      },
    });

    // Step 5: Commit the transaction after Stripe session creation
    await session.commitTransaction();

    res.status(200).json({
      status: "success",
      sessionId: stripeSession.id,
      session: stripeSession,
      amount,
    });

    // End the session
    session.endSession();
  } catch (error) {
    // Rollback the transaction if an error occurs
    await session.abortTransaction();
    session.endSession();

    console.error("Error in payment process:", error);
    return next(
      new AppError("Failed to process the payment. Please try again.", 500)
    );
  }
});
