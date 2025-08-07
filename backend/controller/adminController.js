const bookSchema = require("../model/bookDetail");
const Async = require("../utils/catchAsync");
// const apiFeatures = require("../utils/apiFeatures");
const AppError = require("../utils/ErrorHandler");
const APIFeatures = require("../utils/apiFeatures");

exports.getAllBooks = Async(async (req, res, next) => {
  const features = new APIFeatures(bookSchema.find(), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate();
  const books = await features.query;
  res.status(200).json({
    status: "success",
    record: books.length,
    data: { books },
  });
});
// exports.getAllBooks = Async(async (req, res, next) => {
//   const books = await bookSchema.find();
//   res.status(200).json({
//     status: "success",
//     data: { books },
//   });
// });

// exports.getBook = Async(async (re, res, next) => {
//   const Book=await
// });

exports.createBook = Async(async (req, res, next) => {
  const newBook = await bookSchema.create(req.body);
  console.log(newBook);
  res.status(201).json({
    status: "success",
    data: {
      newBook,
    },
  });
});

exports.updateBook = Async(async (req, res, next) => {
  const { bookId } = req.params;
  const updateDetail = req.body;
  const updatedBook = await bookSchema.findByIdAndUpdate(bookId, updateDetail, {
    new: true,
    runValidators: true,
  });
  if (!updatedBook) {
    return next(new AppError(`No book found with this Book Id ${bookId}`, 404));
  }

  if (updatedBook.rentalStatus === "no") {
    // Delete the rentalAmountPerDay field before sending the response
    updatedBook.rentalAmountPerDay = undefined;
  }

  res.status(200).json({
    status: "succes",
    data: {
      updatedBook,
    },
  });
});

// exports.updateRentalStatus = Async(async (req, res, next) => {
//   const { bookId } = req.params;
//   const updateRental = req.body;
//   const updatedBook = await bookSchema.findByIdAndUpdate(bookId, updateDetail, {
//     new: true,
//     runValidators: true,
//   });
//   if (!updatedBook) {
//     return next(new AppError(`No book found with this Book Id ${bookId}`, 404));
//   }
//   res.status(200).json({
//     status: "succes",
//     data: {
//       updatedBook,
//     },
//   });
// });
exports.deleteBook = Async(async (req, res, next) => {
  const { bookId } = req.params;
  if (!bookId) {
    return next(new AppError(`No book found with this Book Id ${bookId}`, 404));
  }
  const deleted = await await bookSchema.findByIdAndDelete(bookId);
  res.status(204).json({
    status: "success",
    data: null,
  });
});
