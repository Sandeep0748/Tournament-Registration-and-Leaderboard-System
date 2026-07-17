import ApiError from '../utils/ApiError.js';

const notFound = (req, res, next) => {
  const error = new ApiError(404, `Route ${req.originalUrl} not found`);
  next(error);
};

export default notFound;
