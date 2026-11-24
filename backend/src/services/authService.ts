import type { LoginInput, RegisterInput } from "../validators/authValidator.js";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../utils/AppError.js";
import argon2 from "argon2";

export async function registerUser(data: RegisterInput) {
  const alreadyExist = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });
  if (alreadyExist) {
    throw new AppError("Already Exists", 409);
  }
  const passwordHash = await argon2.hash(data.password);
  const user = prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });
  return user;
}

export async function loginUser(data: LoginInput) {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });
  if (!user) {
    throw new AppError("Invalid User Details", 401);
  }

  const isValid = await argon2.verify(user.passwordHash, data.password);

  if (!isValid) {
    throw new AppError("Invalid Password", 401);
  }
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}
