const express = require("express");
const router = express.Router();
const cors = require("cors");
router.use(
  cors({
    origin: "http://localhost:3000", // React app's URL
    methods: ["GET", "POST", "PUT", "DELETE"], // Only POST method for sign-in
    allowedHeaders: ["Content-Type", "Authorization"], // Allowed headers
    credentials: true, // Allow credentials (cookies)
  })
); //impt to run..chl

// const signIn = require("../controller/signinController");
const authController = require("../controller/authController");
const userController = require("../controller/userController");
const payment = require("../controller/payment");
const paymentSuccess = require("../controller/paymentSuccess");
const sendBookDetails=require("../controller/sendBookDetail");
router.post("/signUp", authController.signup);
router.post("/signIn", authController.login);
router.get("/profile", authController.protect, authController.profile);
router.put("/profileUpdate", authController.profileUpdate);
router.get("/signout", authController.signout);
router.post("/forgotpassword", authController.forgotPassword);
router.post("/verifyOtp", authController.verifyOtp);
router.patch("/resetpassword", authController.resetPassword);
router.patch(
  "/updatemypassword",
  authController.protect,
  authController.updatePassword
);
router.get("/books", userController.getAllBooks);
router.post("/addToCart", authController.protect, userController.addToCart);
router.post("/addLikes", authController.protect, userController.addToLike);
router.post("/addRating", authController.protect, userController.addRating);
router.post("/getRating", authController.protect, userController.getRating);
router.post("/addToRental", authController.protect, userController.addToRental);
router.post("/addToOrder", authController.protect, userController.addToOrder);
router.post("/payment", authController.protect, payment.checkout);
router.get("/payment-success", authController.protect, paymentSuccess.sucess);
router.get(
  "/getInCartInRentalInorders",
  authController.protect,
  userController.getInCartInRentalInorders
);
router.get("/getMyRentals",authController.protect,userController.getMyRentals);
router.get("/getMyOrders",authController.protect,userController.getMyOrders);
router.get("/pdf/:isbn",authController.protect,userController.getPdfByIsbn);

module.exports = router;
