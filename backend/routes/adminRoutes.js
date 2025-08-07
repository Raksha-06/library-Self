const express = require("express");
const router = express.Router();
const bookController = require("../controller/adminController");
const authController = require("../controller/authController");

router.post(
  "/owner/signup-admin",
  authController.signup,
  authController.restrictTo("owner")
);
// router.post("/login", authController.login);
router.post("/forgotpassword", authController.forgotPassword);
router.post("/verifyOtp", authController.verifyOtp);
router.patch("/resetpassword", authController.resetPassword);
// router.patch("/resetpassword/:token", authController.resetPassword);

router.patch(
  "/updatemypassword",
  authController.protect,
  authController.updatePassword
);

router.get("/signout", authController.signout);
router.route("/admin-home").get(bookController.getAllBooks);
// router.route("/search").get(bookController.getSearchBook);

router
  .route("/new-book")
  .post(authController.protect, bookController.createBook);
router
  .route("/update-book/:bookId")
  .patch(authController.protect, bookController.updateBook);
router
  .route("/update-rent-status/:bookId")
  .patch(authController.protect, bookController.updateBook);
router
  .route("/update-stock/:bookId")
  .patch(authController.protect, bookController.updateBook);

// router.route("/get-book-details/:bookId").get(bookController.getBook);
router
  .route("/delete-book/:bookId")
  .delete(authController.protect, bookController.deleteBook);

// router
//   .route("/:id")
//   .get(bookController.getBook)
//   .patch(bookController.updateBook);
//   .delete(
//     authController.protect,
//     authController.restrictTo("admin", "staff"),
//     tourController.deleteBook
//   )

module.exports = router;
