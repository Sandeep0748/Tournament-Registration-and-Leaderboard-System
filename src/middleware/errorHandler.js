import ApiError from '../utils/ApiError.js';

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;
  error.errors = err.errors || [];

  if (err.name === 'CastError') {
    error.message = 'Resource not found';
    error.statusCode = 404;
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    error.message = `${field} already exists`;
    error.statusCode = 409;
  }

  if (err.name === 'ValidationError') {
    error.message = Object.values(err.errors).map((val) => val.message);
    error.statusCode = 400;
  }

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors,
    });
  }

  res.status(error.statusCode).json({
    success: false,
    message: error.message || 'Server Error',
    errors: Array.isArray(error.message) ? error.message : error.errors,
  });
};

export default errorHandler;
