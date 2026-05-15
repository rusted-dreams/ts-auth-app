import { Request, Response, NextFunction } from "express";

// Wraps async route handlers so thrown errors automatically reach the global error handler.
// Without this, unhandled promise rejections in async handlers would crash the server.
export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
