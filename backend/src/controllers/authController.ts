import type { Request, Response } from "express";
import { LoginSchema, registerSchema } from "../validators/authValidator.js";
import { AppError } from "../utils/AppError.js";
import { loginUser, registerUser } from "../services/authService.js";

export async function register(req: Request, res: Response): Promise<void> {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    throw new AppError("Invalid email or password", 401);
  }
  const user = await registerUser(result.data);
  res.status(201).json({ user });
}

export async function login(req: Request, res: Response): Promise<void> {
  const result = LoginSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError("Invalid email or password", 401);
  }

  const user = await loginUser(result.data);
  res.status(200).json({ user });
}
