// 404 handler
// This middleware runs when no route matches the incoming request.
// It sets the response status to 404 and forwards an error to the error handler.
exports.notFound = (req, res, next) => {
  res.status(404); // Set status code to "Not Found"
  next(new Error(`Not Found - ${req.originalUrl}`)); 
  // Pass an error object with the requested URL to the next middleware
};

// General error handler (compatible with Express 5)
// This catches any errors passed via "next(error)" or thrown in routes/controllers.
exports.errorHandler = (err, _req, res, _next) => {
  // Use the existing statusCode if set, otherwise default to 500 (server error)
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  // Send a JSON response with error details
  res.status(status).json({
    // Error message (or fallback if none is provided)
    message: err.message || 'Server error',

    // Error stack trace (only show in development, hide in production)
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack
  });
};
