const stripe = require("stripe")(
  "sk_test_51QqwsbAGeV6F1Et8LXx8orVM17aIdx5r0PEC5PbWwUcxAR38kcQJ3CiEc9okk3323PYzAWoHVt8wBrwnIrvl1nfR00FNzG7gE8"
);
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
