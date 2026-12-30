const express = require("express");
const router = express.Router();
const { sendEmail } = require("../controllers/emailController");
const { emailLimiter, validateEmail } = require("../middleware");

router.post("/email", emailLimiter, validateEmail, sendEmail);

module.exports = router;
