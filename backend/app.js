const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const signIn = require("./controller/logInController");
const signUp = require("./controller/signUpController");
const errorHandlingmiddleware = require("./utils/errorHandlingmiddleware");
// const authController = require("./controller/authController");
// Middleware setup
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());

// Test route

// Set cookie route for testing
app.get("/set-cookie", (req, res) => {
  res.cookie("jwt", "testTokenValue", { httpOnly: true });
  res.status(200).send("Cookie has been set");
});
// Global error handler middleware (at the end)
app.use((err, req, res, next) => {
  // If the error is operational
  if (err.isOperational) {
    console.log("erro hnadling middleware");
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }
});
app.get("/libraryself", (req, res) => {
  res.status(200).send("Hello");
  console.log("Hello, welcome");
});

// app.post("/api/libraryself/admin/sign-in", authController.login);
// Use defined routes
app.use("/api/libraryself/admin", adminRoutes);
app.use("/api/libraryself/user", userRoutes);
app.use(errorHandlingmiddleware); // Use the global error handler middleware (must be placed last)
// Export the app modulev
module.exports = app;
