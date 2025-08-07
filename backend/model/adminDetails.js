const mongoose = require("mongoose");
const crypto = require("crypto");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const adminSchema = mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  emailId: {
    type: String,
    required: [true, "Enter your emial Id"],
    unique: true,
  },
  post: {
    type: String,
    enum: ["owner", "admin"],
    default: "admin",
  },
  password: {
    type: String,
    required: [true, "Enter password to proceed!!"],
    minlength: 8,
    select: false,
  },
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
  passwordChangedAt: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  active: {
    type: Boolean,
    default: true,
    select: false,
  },
});

adminSchema.pre("save", async function (next) {
  // Only run this function if password was actually modified
  if (!this.isModified("password")) return next();

  // Hash the password with cost of 12
  this.password = await bcrypt.hash(this.password, 12);

  // Delete passwordConfirm field
  this.passwordConfirm = undefined;
  next();
});

adminSchema.pre("save", function (next) {
  if (!this.isModified("password") || this.isNew) return next();

  this.passwordChangedAt = Date.now() - 1000; // -1000 to make sure pasd chnged before new token gnereted.. not an issue judt done
  next();
  // 1000: The code subtracts 1000 milliseconds (1 second) from the current time. The reason for this is to make sure that the password change time is set slightly earlier than the time a new JWT token (or any authentication token) is generated.
});

//query middleware //this middleware excutes query where it has find options //like find and update
adminSchema.pre(/^find/, function (next) {
  // this points to the current query
  this.find({ active: { $ne: false } });
  next();
});

adminSchema.methods.correctPassword = async function (
  candidatePassword,
  userPassword
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

adminSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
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

adminSchema.methods.createPasswordResetToken = function () {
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

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
