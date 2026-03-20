const jwt = require('jsonwebtoken');

// Generate a signed access token for API authorization.
const generateAccessToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || process.env.JWT_EXPIRES_IN || '15m',
  });

// Generate a signed refresh token for session renewal.
const generateRefreshToken = (payload) =>
  jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });

module.exports = {
  generateAccessToken,
  generateRefreshToken,
};
