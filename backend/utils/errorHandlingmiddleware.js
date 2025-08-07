// errorHandler.js
const AppError = require("./ErrorHandler"); // Import the AppError class

module.exports = (err, req, res, next) => {
  // Handle operational errors (validation, not found, etc.)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  // Handle non-operational errors (unexpected errors, bugs)
  console.error("ERROR 💥", err); // Log stack trace for debugging
  return res.status(500).json({
    status: "error",
    message: "Something went wrong! Please try again later.",
  });
};
