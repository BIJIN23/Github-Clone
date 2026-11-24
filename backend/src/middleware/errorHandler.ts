import type { Response, Request, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { Prisma } from "../../generated/prisma/client.js";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(err);
    return;
  }
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }
  if (
    err instanceof Prisma.PrismaClientKnownRequestError &&
    err.code === "P2002"
  ) {
    res.status(409).json({
      message: "A record with this unique value already exists",
    });
    return;
  }
  console.error(" Unexpected error:", err);
  res.status(500).json({ message: "Internal Server Error" });
}
