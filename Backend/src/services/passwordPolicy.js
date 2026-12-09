// src/services/passwordPolicy.js
const crypto = require('crypto');

const MIN_PASSWORD_LENGTH = 8;

// Reset tokens are stored as SHA-256 hashes so a DB leak does not expose live reset links.
const hashResetToken = (token) => crypto.createHash('sha256').update(String(token)).digest('hex');

module.exports = { MIN_PASSWORD_LENGTH, hashResetToken };
