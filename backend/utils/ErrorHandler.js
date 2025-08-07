class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;

    // Using 'fail' for 4xx errors and 'error' for 5xx errors
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.isOperational = true; // Set to true to indicate operational error (client error)

    // Capture the stack trace to preserve the error details
    Error.captureStackTrace(this, this.constructor);
  }
}
module.exports = ErrorHandler;
