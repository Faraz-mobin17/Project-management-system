const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((err) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Async error:", err);
      }
      next(err);
    });
  };
};

export { asyncHandler };
