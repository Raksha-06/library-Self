const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/ErrorHandler");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const sendEmail = require("../utils/email");
const adminModel = require("../model/adminDetails");
const customerModel = require("../model/userDataModel");

// Dynamically import model based on the route (Admin or User)
const getModel = (url) => {
  console.log("hii");
  if (url.includes("/admin")) {
    return adminModel; // Admin model
  } else if (url.includes("/user")) {
    console.log(url);
    return customerModel; // User model
  }
  return null; // If no model is found, return null or handle as needed
};

// Helper function to sign JWT token
const signToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN, // This should be a valid value from the environment
  });

// Helper function to create and send the token via response
const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id, user.role); // Use role from user (Admin or User)

  // Send JWT via cookie
  const cookieOptions = {
    // Ensure that JWT_EXPIRES_IN is a valid number and convert it to milliseconds
    expires: Date.now() + process.env.JWT_EXPIRES_IN * 12 * 60 * 60 * 1000, // Convert to milliseconds
    // expires: new Date(Date.now() + 1 * 60 * 1000), // Convert to milliseconds
    secure: process.env.NODE_ENV === "production", // Only set secure flag in production
    httpOnly: true,
  };

  res.cookie("jwt", token, cookieOptions);
  // console.log(res.cookie.jwt);
  user.password = undefined; // Remove password from output

  const decodeResult = jwt.decode(token);
  const chkUserPost = decodeResult.role; // Store role in the decoded token
  console.log("from create token", cookieOptions, user, token);
  res.status(statusCode).json({
    status: "success",
    token,
    chkUserPost,
    data: user,
  });
};

// Decode JWT token and return decoded result
const decode = async (jwtToken) => {
  try {
    const result = await promisify(jwt.verify)(
      jwtToken,
      process.env.JWT_SECRET
    );
    return result;
  } catch (error) {
    // Return null or throw an error based on your use case
    return null; // or throw error;
  }
};

// User/Admin signup - create new user/admin and send JWT token
exports.signup = catchAsync(async (req, res, next) => {
  console.log(req.originalUrl);
  const Model = getModel(req.originalUrl); // Get model dynamically based on the route
  console.log(Model);
  if (!Model) return next(new AppError("Route not found", 404));

  const newUser = await Model.create(req.body);
  createSendToken(newUser, 201, res);
});

// User/Admin login - validate email and password, then send JWT token
// exports.login = catchAsync(async (req, res, next) => {
//   const { emailId, password } = req.body;
//   const Model = getModel(req.originalUrl); // Get model dynamically based on the route

//   if (!Model) return next(new AppError("Route not found", 404));

//   if (!emailId || !password) {
//     return next(new AppError("Please provide both email and password", 400));
//   }

//   const user = await Model.findOne({ emailId }).select("+password");
//   // console.log(user);
//   if (!user || !(await user.correctPassword(password, user.password))) {
//     return next(new AppError("Incorrect email or password", 404));
//   }

//   createSendToken(user, 200, res);
// });

// User/Admin login - validate email and password, then send JWT token
exports.login = catchAsync(async (req, res, next) => {
  const { emailId, password } = req.body;
  const Model = getModel(req.originalUrl); // Dynamically get model

  if (!Model) return next(new AppError("Route not found", 404));
  if (!emailId || !password) {
    return next(new AppError("Please provide both email and password", 400));
  }

  const user = await Model.findOne({ emailId }).select("+password");

  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError("Incorrect email or password", 404));
  }

  // ✅ CLEANUP: Remove expired rentals if this is a Customer
  if ( Array.isArray(user.rentals)) {
    const now = new Date();
    console.log(user.rentals);
   console.log(
  user.rentals
    .map(rental => rental.expiryDate)
);
console.log(user.rentals.map(rental=> rental.expiryDate>now));

    user.rentals = user.rentals.filter(rental => rental.expiryDate > now);
    //await user.save();
    await user.save({ validateBeforeSave: false });
//This avoids triggering validation on unrelated fields like passwordConfirm, and only saves the change to rentals.
//

// | Goal                                 | Use                                          |
// | ------------------------------------ | -------------------------------------------- |
// | Save updated `rentals` only          | `user.save({ validateBeforeSave: false })` ✅ |
// | Avoid Mongoose validation completely | `Model.updateOne(...$pull...)` 🔥            |
// | Avoid touching `passwordConfirm`     | ✅ Both approaches do                         |

  }

  createSendToken(user, 200, res);
});




// Middleware to protect routes (ensure user/admin is logged in)
exports.protect = catchAsync(async (req, res, next) => {
  console.log("hello from protect", req.cookies);
  let token = req.cookies.jwt;
  if (!token) {
    // console.log(token);
    return next(
      new AppError("You are not logged in. Please log in to access", 401)
    );
  }

  const decodedJWT = await decode(token);
  const Model = getModel(req.originalUrl); // Get model dynamically based on the route

  if (!Model) return next(new AppError("Route not found", 404));

  const currentUser = await Model.findById(decodedJWT.id);

  if (!currentUser) {
    return next(new AppError("User no longer exists. Access denied", 401));
  }

  if (currentUser.changedPasswordAfter(decodedJWT.iat)) {
    return next(
      new AppError("Password recently changed. Please log in again", 401)
    );
  }
  // console.log(currentUser);
  req.user = currentUser;
  req.post = decodedJWT.post;
  next();
});

exports.profile = catchAsync(async (req, res, next) => {
  if (!req.user) {
    return next(new AppError("Error in loading your profile", 401));
  }
  res.status(200).json({
    status: "success",
    data: req.user, // Send user data as the response
  });
});

exports.profileUpdate = catchAsync(async (req, res, next) => {
  // Extract data from request body

  const { profileId, name, emailId } = req.body;

  // Validate the input
  if (!profileId || !name || !emailId) {
    return next(
      new AppError("ProfileId, name, and emailId are required.", 400)
    );
  }

  // Update the user using Mongoose findOneAndUpdate
  try {
    // Attempt to find and update the user document
    const updatedUser = await customerModel.findOneAndUpdate(
      { profileId }, // Find the user by profileId
      { name, emailId }, // Fields to update (make sure the field names match your model)
      { new: true, runValidators: true } // Return the updated document, validate before updating
    );

    // If no user is found with the provided profileId, return an error
    if (!updatedUser) {
      return next(new AppError("User not found!", 404)); // Custom error if user not found
    }

    // Successfully updated, return the updated data
    return res.status(200).json({
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    // Catch Mongoose validation errors
    if (error.name === "ValidationError") {
      console.log("validation error colsole log...", error.message);
      return next(new AppError(error.message, 400)); // Send the validation error message (e.g., email invalid)
    }

    // Catch all other types of errors (e.g., database issues, etc.)
    return next(
      new AppError("An error occurred while updating the profile.", 500)
    );
  }
});

// Middleware to restrict access based on user roles (admin or user)
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to perform this action", 403)
      );
    }
    next();
  };
};

// Password reset flow
exports.forgotPassword = catchAsync(async (req, res, next) => {
  const Model = getModel(req.originalUrl); // Get model dynamically based on the route

  if (!Model) return next(new AppError("Route not found", 404));

  const user = await Model.findOne({ emailId: req.body.email });
  if (!user) {
    return next(new AppError("No user found with this email", 404));
  }

  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  const message = `Forgot your password? Use this OTP: ${resetToken}`;
  try {
    await sendEmail({
      email: user.emailId,
      subject: "Your password reset token (valid for 5 minutes)",
      message,
    });
    res
      .status(200)
      .json({ status: "success", message: "Token sent to email!" });
  } catch (err) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });
    return next(
      new AppError(
        "There was an error sending the email. Try again later.",
        500
      )
    );
  }
});

// OTP verification for password reset
exports.verifyOtp = catchAsync(async (req, res, next) => {
  const Model = getModel(req.originalUrl); // Get model dynamically based on the route

  if (!Model) return next(new AppError("Route not found", 404));

  const user = await Model.findOne({
    emailId: req.body.email,
    passwordResetToken: req.body.passwordResetToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError("Invalid or expired OTP", 400));
  }

  res.status(200).json({ status: "success", message: "OTP verified" });
});

// Reset password with valid OTP
exports.resetPassword = catchAsync(async (req, res, next) => {
  const Model = getModel(req.originalUrl); // Get model dynamically based on the route

  if (!Model) return next(new AppError("Route not found", 404));

  const user = await Model.findOne({
    emailId: req.body.email,
    // passwordResetToken: req.body.passwordResetToken,
    // passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError("Token is invalid or has expired", 400));
  }

  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  createSendToken(user, 200, res);
});

// Update password after user/admin logs in
exports.updatePassword = catchAsync(async (req, res, next) => {
  const Model = getModel(req.originalUrl); // Get model dynamically based on the route

  if (!Model) return next(new AppError("Route not found", 404));

  const user = await Model.findById(req.user._id).select("+password");

  if (!(await user.correctPassword(req.body.passwordCurrent, user.password))) {
    return next(new AppError("Your current password is incorrect", 401));
  }

  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;
  await user.save();

  createSendToken(user, 200, res);
});

// Sign out (clear JWT cookie)
exports.signout = (req, res) => {
  res.cookie("jwt", "loggedout", {
    expires: new Date(Date.now() + 10 * 1000), // Expire in 10 seconds
    httpOnly: true,
  });

  res
    .status(200)
    .json({ status: "success", message: "You have successfully logged out!" });
};
