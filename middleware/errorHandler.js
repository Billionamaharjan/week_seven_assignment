function errorHandler(err, req, res, next) {
  console.error('Unhandled server error:', err.message);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    error: 'Internal server error. Please try again later.',
  });
}

module.exports = errorHandler;
