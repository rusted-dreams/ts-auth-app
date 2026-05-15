import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError.js";
import mongoose from "mongoose";

// Express treats any middleware with 4 params as an error handler.
// All errors in the app flow through here.
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  let statusCode = 500;
  let message = "Something went wrong";
  let errorCode = "INTERNAL_ERROR";

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    errorCode = err.errorCode;
  } else if (err instanceof mongoose.Error.ValidationError) {
    // Mongoose schema validation failure
    const messages = Object.values(err.errors).map((e) => e.message);
    statusCode = 400;
    message = `Validation failed: ${messages.join(", ")}`;
    errorCode = "VALIDATION_ERROR";
  } else if (err instanceof mongoose.Error.CastError) {
    // Invalid ObjectId format
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
    errorCode = "CAST_ERROR";
  } else if (err.name === "MongoServerError" && (err as any).code === 11000) {
    // Duplicate key (unique constraint violation)
    const field = Object.keys((err as any).keyValue || {}).join(", ");
    statusCode = 409;
    message = `Duplicate value for: ${field}`;
    errorCode = "DUPLICATE_KEY";
  } else if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
    errorCode = "INVALID_TOKEN";
  } else if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token has expired";
    errorCode = "TOKEN_EXPIRED";
  }

  // Log unexpected errors loudly
  if (statusCode === 500) {
    console.error("🔴 UNEXPECTED ERROR:", err);
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errorCode,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
};
