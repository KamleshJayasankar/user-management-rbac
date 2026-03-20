const ApiError = require('../utils/ApiError');

// Send consistent JSON errors and normalize common MongoDB/JWT failures.
const errorMiddleware = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  if (err.name === 'CastError') {
    error = new ApiError(400, `Invalid resource ID: ${err.value}`);
  }

  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyValue || {})[0];
    error = new ApiError(400, `${duplicateField} already exists`);
  }

  if (err.name === 'JsonWebTokenError') {
    error = new ApiError(401, 'Invalid token');
  }

  if (err.name === 'TokenExpiredError') {
    error = new ApiError(401, 'Token has expired');
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorMiddleware;
