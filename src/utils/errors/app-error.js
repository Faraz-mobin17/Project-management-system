// utils/errors/index.js

import { StatusCodes, getReasonPhrase } from "http-status-codes";
import { ApiError } from "../api-error.js";

// Extend ApiError with custom classes
class BadRequestError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.BAD_REQUEST)) {
    super(StatusCodes.BAD_REQUEST, message, true, "", "BadRequestError");
  }
}

class UnauthorizedError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.UNAUTHORIZED)) {
    super(StatusCodes.UNAUTHORIZED, message, true, "", "UnauthorizedError");
  }
}

class ForbiddenError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.FORBIDDEN)) {
    super(StatusCodes.FORBIDDEN, message, true, "", "ForbiddenError");
  }
}

class NotFoundError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.NOT_FOUND)) {
    super(StatusCodes.NOT_FOUND, message, true, "", "NotFoundError");
  }
}

class MethodNotAllowedError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.METHOD_NOT_ALLOWED)) {
    super(
      StatusCodes.METHOD_NOT_ALLOWED,
      message,
      true,
      "",
      "MethodNotAllowedError",
    );
  }
}

class ConflictError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.CONFLICT)) {
    super(StatusCodes.CONFLICT, message, true, "", "ConflictError");
  }
}

class UnprocessableEntityError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.UNPROCESSABLE_ENTITY)) {
    super(
      StatusCodes.UNPROCESSABLE_ENTITY,
      message,
      true,
      "",
      "UnprocessableEntityError",
    );
  }
}

class TooManyRequestsError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.TOO_MANY_REQUESTS)) {
    super(
      StatusCodes.TOO_MANY_REQUESTS,
      message,
      true,
      "",
      "TooManyRequestsError",
    );
  }
}

class InternalServerError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.INTERNAL_SERVER_ERROR)) {
    super(
      StatusCodes.INTERNAL_SERVER_ERROR,
      message,
      true,
      "",
      "InternalServerError",
    );
  }
}

class ServiceUnavailableError extends ApiError {
  constructor(message = getReasonPhrase(StatusCodes.SERVICE_UNAVAILABLE)) {
    super(
      StatusCodes.SERVICE_UNAVAILABLE,
      message,
      true,
      "",
      "ServiceUnavailableError",
    );
  }
}

export {
  ApiError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  MethodNotAllowedError,
  ConflictError,
  UnprocessableEntityError,
  TooManyRequestsError,
  InternalServerError,
  ServiceUnavailableError,
};
