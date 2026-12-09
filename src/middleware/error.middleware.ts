import { CustomError } from "@/errors/custom.error";
import { NextFunction, Request, Response } from "express";

export default function errorMiddleware(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log(error instanceof CustomError);

  if (error instanceof CustomError) {
    return res.status(error.statusCode).json({
      timestamp: new Date(),
      message: error.message,
      statusCode: error.statusCode,
      success: false,
    });
  }

  return res.status(500).json({
    timestamp: new Date(),
    message: error.message ?? "Internal Server Error",
    statusCode: 500,
    success: false,
  });
}
