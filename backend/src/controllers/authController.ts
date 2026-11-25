import type { Request, Response } from "express";
import { LoginSchema, registerSchema } from "../validators/authValidator.js";
import { AppError } from "../utils/AppError.js";
import { loginUser, registerUser } from "../services/authService.js";
import { createSession, deleteSession } from "../services/sessionServices.js";

export async function register(req: Request, res: Response): Promise<void> {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    throw new AppError("Invalid request data", 400);
  }
  const user = await registerUser(result.data);
  res.status(201).json({ user });
}

export async function login(req: Request, res: Response): Promise<void> {
  const result = LoginSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError("Invalid request data", 400);
  }

  const user = await loginUser(result.data);
  const token = await createSession(user.id);

  res.cookie("teamflow_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });

  res.status(200).json({ message: "Login Successful ", user });
}

export async function getCurrentUser(req: Request, res: Response) {
  const user = res.locals.user;
  res.status(200).json({ user });
}

export async function logout(req: Request, res: Response) {
  const token = req.cookies.teamflow_session;
  const logoutUser = await deleteSession(token);
  res.clearCookie("teamflow_session", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  res.status(200).json(logout);
}
