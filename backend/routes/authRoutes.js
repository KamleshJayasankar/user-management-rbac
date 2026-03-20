const express = require('express');
const { body } = require('express-validator');
const {
  register,
  login,
  logout,
  refreshToken,
  getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Validation rules for user registration.
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
];

// Validation rules for login.
const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// Register a user account.
router.post('/register', registerValidation, register);

// Log in a user and set the refresh token cookie.
router.post('/login', loginValidation, login);

// Log out a user by clearing the refresh token cookie.
router.post('/logout', logout);

// Get a new access token from the refresh token cookie.
router.post('/refresh-token', refreshToken);

// Fetch the authenticated user's profile.
router.get('/me', protect, getMe);

module.exports = router;
