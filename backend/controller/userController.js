const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/ErrorHandler");
const APIFeatures = require("../utils/apiFeatures");
const bookSchema = require("../model/bookDetail");
const User = require("../model/userDataModel");
const ratingModel = require("../model/ratingModel");
const bookDetail = require("../model/bookDetail");
const orderModel = require("../model/orderDetails");


exports.getAllBooks = catchAsync(async (req, res, next) => {
  const features = new APIFeatures(bookSchema.find(), req.query)
    .filter()
    .sort();
  const books = await features.query;
  res.status(200).json({
    status: "success",
    record: books.length,
    data: { books },
  });
});


exports.addToCart = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const bookId = req.body.bookId;

  // Find the user
  const user = await User.findById(userId);
  if (user.cart.includes(bookId)) {
    const updateUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { cart: bookId } },
      { new: true }
    );
    return res.status(200).json({
      message: "Book removed from cart",
      updateUser,
    });
  } else {
    const updateUser = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { cart: bookId } },
      { new: true }
    );
    return res.status(200).json({
      message: "Book added to cart",
      updateUser,
    });
  }
});

exports.addToLike = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const bookId = req.body.bookId;
  const user = await User.findById(userId);
  if (user.likedBooks.includes(bookId)) {
    const updateUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { likedBooks: bookId } },
      { new: true }
    );
    return res.status(200).json({
      message: "Book removed from likes",
      updateUser,
    });
  } else {
    const updateUser = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { likedBooks: bookId } },
      { new: true }
    );
    return res.status(200).json({
      message: "Book added to liked List",
      updateUser,
    });
  }
});

exports.addRating = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const bookId = req.body.bookId;
  const ratings = req.body.ratings;
  let existRating = await ratingModel.findOne({ userId, bookId });
  if (existRating) {
    existRating.rating = ratings;
    await existRating.save();
  } else {
    const newRating = new ratingModel({
      userId: userId,
      bookId: bookId,
      rating: ratings,
    });
    await newRating.save();
  }
  updateAvgRating(bookId);
  res.status(200).json({
    message: "Review added successfully",
    rating: ratings,
  });
});

const updateAvgRating = catchAsync(async (bookId) => {
  const ratings = await ratingModel.find({ bookId });
  if (ratings.length === 0) {
    return;
  }

  // Calculate the average rating
  const avgRating =
    ratings.reduce((acc, record) => acc + record.rating, 0) / ratings.length;

  // Update the book document with the new average rating
  const updating = await bookDetail.findByIdAndUpdate(
    bookId,
    { rating: avgRating }, // Set the 'rating' field to the new average rating
    { new: true } // Optionally return the updated document
  );

  // If the update fails, throw an error
  if (!updating) {
    return next(new AppError("Can't update Ratings...Try again later!", 500));
  }

  return updating;
});

exports.getRating = catchAsync(async (req, res, next) => {
  const userId = req.user._id;

  const bookId = req.body.bookId;
  console.log(userId, req.body.bookId);
  if (!userId || !bookId) {
    return res.status(400).json({
      message: "User ID and Book ID are required",
    });
  }
  let existRating = await ratingModel.findOne({ userId, bookId });
  existRating = existRating.rating;
  if (!existRating) {
    res.status(404).json({
      message: "no ratings",
    });
  }
  res.status(200).json({
    existRating,
  });
});

exports.addToRental = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const bookId = req.body.bookId;
  const user = await User.findById(userId);
  if (user.inRental.includes(bookId)) {
    const updateInRentals = await User.findOneAndUpdate(
      userId,
      { $pull: { inRental: bookId } },
      { new: true }
    );
    res.status(200).json({
      message: "removed from InRental",
      updateInRentals,
    });
  } else {
    const updateInRentals = await User.findOneAndUpdate(
      userId,
      { $addToSet: { inRental: bookId } },
      { new: true }
    );
    res.status(200).json({
      message: "added to InRental",
      updateInRentals,
    });
  }
});

exports.addToOrder = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const bookId = req.body.bookId;
  const user = await User.findById(userId);
  if (user.inOrder.includes(bookId)) {
    const updateInOrder = await User.findOneAndUpdate(
      userId,
      { $pull: { inOrder: bookId } },
      { new: true }
    );
    res.status(200).json({
      message: "removed from InOrder",
      updateInOrder,
    });
  } else {
    const updateInOrder = await User.findOneAndUpdate(
      userId,
      { $addToSet: { inOrder: bookId } },
      { new: true }
    );
    res.status(200).json({
      message: "added to InOrder",
      updateInOrder,
    });
  }
});

// exports.getRentalOrder = catchAsync(async (req, res, next) => {
//   const userId = req.user._id;
//   const user = await User.findById(userId);
//   let inRentals;
//   let inOrders;
//   if (user) {
//     inRentals = user.inRental;
//     inOrders = user.inOrder;
//     console.log(inRentals, inOrders);
//   }
//   res.status(200).json({
//     user,
//   });
// });



exports.getInCartInRentalInorders=catchAsync(async(req,res,next)=>{
  const userId=req.user._id;
  const user =await User.findById(userId);
  let inCart;
  let inRental;
  let inOrder;
  if(user){
    inOrder=user.inOrder||[];
    inRental=user.inRental||[];
    inCart=user.cart||[];
  }
    res.status(200).json({
    status: "success",
    data: {
      inOrder,
      inRental,
      inCart,
    },
  });


})



// exports.getMyRentals=catchAsync(async(req,res,next)=>{
//   // console.log("recived log");
//     const userId=req.user._id;
//   const user =await User.findById(userId);
//   const rentals=user.rentals;
//   res.status(200).json({
//    rentals
//   })
// })
exports.getMyRentals = catchAsync(async (req, res, next) => {
  const userId = req.user._id;

  // 1. Get user
  const user = await User.findById(userId);

  // 2. Extract rental entries and book IDs
  const rentals = user.rentals;
    if (!user || !rentals|| user.rentals.length === 0) {
    return res.status(200).json({
      success: true,
      orders: []
    });
  }
  const bookIds = rentals.map(r => r.book); // array of ObjectId

  // 3. Fetch book details in one DB call
  const books = await bookSchema.find({ _id: { $in: bookIds } });

  // 4. Map rentals with their corresponding book details
  const detailedRentals = rentals.map(rental => {
    const bookDetail = books.find(b => b._id.toString() === rental.book.toString());
    return {
      ...rental.toObject(),
      book: bookDetail || null, // replace book ID with full book object
    };
  });
console.log(detailedRentals);
  // 5. Send response
  res.status(200).json({
    success: true,
    rentals: detailedRentals
  });
});


exports.getMyOrders = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const user = await User.findById(userId);
  const orders = user.orders;
    if (!user || !user.orders || user.orders.length === 0) {
    return res.status(200).json({
      success: true,
      orders: []
    });
  }
  const bookIds = orders.map(o => o.bookId);
  const orderIds = orders.map(o => o.orderId);
  const books = await bookSchema.find({ _id: { $in: bookIds } });
  const orderDetailsList = await orderModel.find({ _id: { $in: orderIds } });

  const detailedOrders = orders.map(order => {
   const book = books.find(b => b._id.toString() === order.bookId.toString());
    const orderDetail = orderDetailsList.find(o => o._id.toString() === order.orderId.toString());

        return {
      // ...order, // already a plain object
      book: book || null,
      orderDetails: orderDetail || null
    };
  });

console.log("hello",detailedOrders);
  // 5. Send response
  res.status(200).json({
    success: true,
    orders: detailedOrders
  });
});

const path = require('path');
const fs = require('fs');

exports.getPdfByIsbn = async (req, res) => {
  console.log("hello");
  const { isbn } = req.params;
  console.log(isbn);

  try {
    // Fetch PDF file path from DB or build path
   const pdfPath = path.join(__dirname, '../utils/book.pdf');


    // Security: check file exists
    if (!fs.existsSync(pdfPath)) {
      return res.status(404).json({ message: 'PDF not found' });
    }

    console.log("senr firle");
    // res.setHeader('Content-Type', 'application/pdf');
    // res.sendFile(pdfPath);

    res.setHeader('Content-Type', 'application/pdf');
res.setHeader('Content-Disposition', 'inline'); // or 'attachment' for download
res.sendFile(pdfPath);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching PDF' });
  }
};
