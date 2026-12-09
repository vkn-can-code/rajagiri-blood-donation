// src/middlewares/rateLimiters.js
// Per-IP rate limits for sensitive endpoints. In-memory store: fine for the
// single Node instance we run today; switch to a shared store if we scale out.
const { rateLimit } = require('express-rate-limit');

const make = (windowMinutes, limit, message) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    // Keep the `message` field the web app already reads.
    message: { message },
  });

const tooMany = 'Too many attempts. Please try again later.';

module.exports = {
  loginLimiter: make(15, 10, tooMany),
  forgotPasswordLimiter: make(60, 5, tooMany),
  resetPasswordLimiter: make(15, 10, tooMany),
  registerLimiter: make(60, 10, tooMany),
  // Used by POST /api/auth/refresh once it lands (NEX-48 / P1.1).
  refreshLimiter: make(15, 60, tooMany),
  respondLimiter: make(15, 20, tooMany),
};
