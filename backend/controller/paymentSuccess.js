
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
key= process.env.STRIPE_PUBLIC_KEY;
keys= process.env.STRIPE_SEC_KEY;

const stripe = require("stripe")(keys);
//test
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/ErrorHandler");
const Book = require("../model/bookDetail");
const userModel = require("../model/userDataModel");

exports.sucess = catchAsync(async (req, res, next) => {
  try {
    // Step 1: Verify the session with Stripe
    const sessionId = req.query.session_id;
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") {
      return res.status(400).json({
        status: "failed",
        message: "Payment Failed!!!",
      });
    }

    console.log("sucess entering rental details");
    res.redirect("http://localhost:3000/user/payment-success");
  } catch (error) {
    console.error("Error during payment success processing:", error.message);
    next(
      new AppError(
        `Error during payment success processing: ${error.message}`,
        500
      )
    );
  }
});
