const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const errorType = err.type || 'Internal Server Error';
  const message = err.message || 'An unexpected error occurred.';

  console.error(
    `[API Error] ${req.method} ${req.originalUrl} -> ${statusCode} (${errorType}): ${message}`
  );
  if (statusCode >= 500 && err.stack) {
    console.error(err.stack);
  }

  const response = {
    status: false,
    error: errorType,
    message,
    details: message
  };

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
