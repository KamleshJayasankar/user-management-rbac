const express = require('express');
const { body } = require('express-validator');
const {
  getUsers,
  getUserById,
  updateUserRole,
  updateUserStatus,
  deleteUser,
  updateProfile,
  changePassword,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

// All user routes require a valid authenticated user.
router.use(protect);

// Any logged-in user can update their own profile name.
router.put(
  '/profile',
  body('name').trim().notEmpty().withMessage('Name is required'),
  updateProfile
);

// Any logged-in user can change their password.
router.put(
  '/change-password',
  [
    body('oldPassword').notEmpty().withMessage('Old password is required'),
    body('newPassword')
      .isLength({ min: 8 })
      .withMessage('New password must be at least 8 characters long'),
  ],
  changePassword
);

// Admin-only route to list all users with pagination.
router.get('/', authorize('admin'), getUsers);

// Admins and managers can fetch a single user.
router.get('/:id', authorize('admin', 'manager'), getUserById);

// Admin-only role update route.
router.put(
  '/:id/role',
  authorize('admin'),
  body('role')
    .isIn(['admin', 'manager', 'user'])
    .withMessage('Role must be one of admin, manager, or user'),
  updateUserRole
);

// Admin-only route to toggle user status.
router.put('/:id/status', authorize('admin'), updateUserStatus);

// Admin-only route to delete a user.
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;
