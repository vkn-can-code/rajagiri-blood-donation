// src/services/tokenService.js
// Single place that signs and verifies JWTs. The algorithm is pinned so a
// token signed with any other algorithm (including "none") is rejected.
const jwt = require('jsonwebtoken');

const JWT_ALGORITHM = 'HS256';
const MIN_SECRET_BYTES = 32;

/**
 * Throws if JWT_SECRET is missing or shorter than 32 bytes.
 * Called at startup so the server refuses to boot with a weak secret.
 */
const assertJwtSecret = (secret = process.env.JWT_SECRET) => {
  if (!secret || Buffer.byteLength(secret, 'utf8') < MIN_SECRET_BYTES) {
    throw new Error(`JWT_SECRET must be set and at least ${MIN_SECRET_BYTES} bytes long.`);
  }
  return secret;
};

const generateToken = (user, expiresIn = '24h') =>
  jwt.sign({ id: user.id, role: user.role }, assertJwtSecret(), {
    algorithm: JWT_ALGORITHM,
    expiresIn,
  });

const verifyToken = (token) =>
  jwt.verify(token, assertJwtSecret(), { algorithms: [JWT_ALGORITHM] });

module.exports = { generateToken, verifyToken, assertJwtSecret, JWT_ALGORITHM, MIN_SECRET_BYTES };
