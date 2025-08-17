const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  const errorResponse = {
    success: false,
    statusCode,
    message: err.message || "Internal Server Error",
    errors: err.errors || [], // array of field errors if available
  };

  if (process.env.NODE_ENV === "development") {
    errorResponse.stack = err.stack;
  }

  return res.status(statusCode).json(errorResponse);
};

export { globalErrorHandler };
