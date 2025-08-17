// utils/errors/ApiError.js

import { StatusCodes, getReasonPhrase } from "http-status-codes";

class ApiError extends Error {
  constructor(
    statusCode = StatusCodes.INTERNAL_SERVER_ERROR,
    message = getReasonPhrase(StatusCodes.INTERNAL_SERVER_ERROR),
    isOperational = true,
    stack = "",
    name = "ApiError",
  ) {
    super(message);
    this.name = name;
    this.statusCode = statusCode;
    this.message = message;
    this.success = false;
    this.isOperational = isOperational;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
