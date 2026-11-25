import type { Request, Response, NextFunction } from "express";

import { getSessionUser } from "../services/sessionServices.js";
import { AppError } from "../utils/AppError.js";

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const token: unknown = req.cookies?.teamflow_session;

  if (typeof token !== "string" || !token) {
    throw new AppError("Unauthorized", 401);
  }

  const user = await getSessionUser(token);

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  res.locals.user = user;

  next();
}
