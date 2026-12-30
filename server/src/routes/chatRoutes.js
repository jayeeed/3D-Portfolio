const express = require("express");
const router = express.Router();

const { getOllamaController } = require("../controllers/chatController");
const { chatLimiter, validateChat } = require("../middleware");

router.post("/chat", chatLimiter, validateChat, getOllamaController);

module.exports = router;
