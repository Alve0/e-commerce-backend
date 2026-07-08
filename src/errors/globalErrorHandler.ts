import {
  Errback,
  RequestHandler,
  NextFunction,
  Request,
  Response,
} from "express";
import { NotFoundError } from "./applicationErrorHandler";

function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // Operational errors (expected)
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        code: err.code,
      },
    });
  }

  // Programming errors (unexpected)
  console.error("UNEXPECTED ERROR:", err);

  // Send generic message to client
  res.status(500).json({
    success: false,
    error: {
      message: "Internal server error",
    },
  });
}

const notFoundHandler: RequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const error = new NotFoundError(`Cannot ${req.method} ${req.url}`);
  next(error);
};
export const globalNotFoundHandler = notFoundHandler;

export const globalErrorHandler = errorHandler;
