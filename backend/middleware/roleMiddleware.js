const ApiError = require('../utils/ApiError');

// Restrict access to users whose roles are explicitly allowed.
const authorize = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(401, 'Not authorized, user context is missing'));
  }

  if (!roles.includes(req.user.role)) {
    return next(new ApiError(403, 'Forbidden, insufficient permissions'));
  }

  next();
};

module.exports = {
  authorize,
};
