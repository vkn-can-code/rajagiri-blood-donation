// src/middlewares/requestLogger.js
// Logs method + path only. The query string is dropped because it can carry
// reset tokens, phone numbers or emails; route params that hold tokens are masked.
const redactPath = (originalUrl = '') => {
  const path = originalUrl.split('?')[0];
  return path.replace(/(\/verify-reset-token\/)[^/]+/i, '$1[redacted]');
};

const requestLogger = (req, res, next) => {
  console.log(`[API] ${req.method} ${redactPath(req.originalUrl)}`);
  next();
};

module.exports = { requestLogger, redactPath };
