const express = require("express");
const router = express.Router();
const auth = require("./authController");

router.post("/", auth.login); // Auth controller's login function

module.exports = router;
