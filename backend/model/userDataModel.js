const mongoose = require("mongoose");
const crypto = require("crypto");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const shortid = require("shortid");
const bookDetail = require("./bookDetail");
const orderDetail = require("./orderDetails");
const customerSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  emailId: {
    type: String,
    required: [true, "Enter your email Id"],
    unique: true,
    validate: {
      // Custom regex to validate the email format
      validator: function (value) {
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailRegex.test(value); // Return true if valid email, false if invalid
      },
      message: "Please enter a valid email address", // Error message if validation fails
    },
  },
  dob: {
    type: Date, // This will store the date of birth
    required: true,
  },
  password: {
    type: String,
    required: [true, "Enter password to proceed!!"],
    minlength: 8,
    select: false,
  },
  profileId: {
    type: String,
    unique: true,
    default: shortid.generate, // Automatically generate a unique profile ID using shortid
  },
  likedBooks: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],
  cart: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],
  inOrder: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],
  inRental: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],

  notifications: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  rentals: [
    {
      book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "bookDetail",
        required: true,
      },
      rentalDate: {
        type: Date,
        default: Date.now,
      },
      expiryDate: {
        type: Date,
        required: true,
      },
      rentedAmount: {
        type: Number,
        required: true,
      },
    },
  ],
  // orders: [
  //   {
  //     bookId: {
  //       type: mongoose.Schema.Types.ObjectId,
  //       ref: bookDetail,
  //       required: true,
  //     },
  //     orderId: {
  //       type: mongoose.Schema.Types.ObjectId,
  //       ref: orderDetail,
  //       required: true,
  //     },
  //   },
  // ],
  orders: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: orderDetail,
        required: true,
      },
  ],
  pastHistoryRentals: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],
  readingList: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],
  downloadList: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: bookDetail,
    },
  ],
  passwordConfirm: {
    type: String,
    required: true,

    validate: {
      // This only works on CREATE and SAVE!!!
      validator: function (el) {
        return el === this.password;
      },
      message: "Passwords are not the same!",
    },
  },
  newsletter: { type: Boolean, default: false },

  passwordChangedAt: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  active: {
    type: Boolean,
    default: true,
    select: false,
  },
});
customerSchema.pre("save", async function (next) {
  // Only run this function if password was actually modified
  if (!this.isModified("password")) return next();

  // Hash the password with cost of 12
  this.password = await bcrypt.hash(this.password, 12);

  // Delete passwordConfirm field
  this.passwordConfirm = undefined;
  next();
});

customerSchema.pre("save", function (next) {
  if (!this.isModified("password") || this.isNew) return next();

  this.passwordChangedAt = Date.now() - 1000; // -1000 to make sure pasd chnged before new token gnereted.. not an issue judt done
  next();
  // 1000: The code subtracts 1000 milliseconds (1 second) from the current time. The reason for this is to make sure that the password change time is set slightly earlier than the time a new JWT token (or any authentication token) is generated.
});

//query middleware //this middleware excutes query where it has find options //like find and update
customerSchema.pre(/^find/, function (next) {
  // this points to the current query
  this.find({ active: { $ne: false } });
  next();
});

customerSchema.methods.correctPassword = async function (
  candidatePassword,
  userPassword
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

customerSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(
      this.passwordChangedAt.getTime() / 1000,
      10
    );

    return JWTTimestamp < changedTimestamp;
  }

  // False means NOT changed
  return false;
};

customerSchema.methods.createPasswordResetToken = function () {
  // const resetToken = crypto.randomBytes(32).toString("hex");
  // // send to userr
  // //reset password the user use to create a real password
  // //only user have access to this token
  // //this token act like a password

  // this.passwordResetToken = crypto
  //   .createHash("sha256")
  //   .update(resetToken)
  //   .digest("hex");

  // //console.log({ resetToken }, this.passwordResetToken);

  // this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

  // return resetToken;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  // Save OTP and its expiration time
  console.log(otp);
  this.passwordResetToken = otp;
  this.passwordResetExpires = Date.now() + 5 * 60 * 1000; // 10 minutes return otp;
  return otp;
};

const customer = mongoose.model("Customer", customerSchema);
module.exports = customer;
