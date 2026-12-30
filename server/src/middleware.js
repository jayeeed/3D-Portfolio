const { rateLimit } = require("express-rate-limit");

// ponytail: in-memory counters, so each serverless instance counts separately.
// Use a shared store (e.g. Redis) if abuse continues.
const limit = (minutes, max) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit: max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please try again later." },
  });

const isText = (value, max) =>
  typeof value === "string" && value.trim() !== "" && value.length <= max;

function validateEmail(req, res, next) {
  const { name, email, message } = req.body;
  const valid =
    isText(name, 80) &&
    !/[\r\n]/.test(name) &&
    isText(email, 254) &&
    // A single plain address: separators would let one request mail many people
    /^[^\s@,;:<>()"]+@[^\s@,;:<>()"]+\.[^\s@,;:<>()"]+$/.test(email) &&
    isText(message, 5000);

  if (!valid) return res.status(400).json({ error: "Invalid input" });
  next();
}

function validateChat(req, res, next) {
  if (!isText(req.body.query, 1000)) {
    return res.status(400).json({ error: "Invalid input" });
  }
  next();
}

module.exports = {
  emailLimiter: limit(15, 5),
  chatLimiter: limit(1, 20),
  validateEmail,
  validateChat,
};
