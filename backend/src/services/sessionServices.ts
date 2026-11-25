import { randomUUID } from "node:crypto";
import { prisma } from "../lib/prisma.js";
import {
  generateSessionToken,
  hashSessionToken,
} from "../utils/sessionToken.js";
import { AppError } from "../utils/AppError.js";

export async function createSession(userId: number): Promise<string> {
  const sessionToken = generateSessionToken();
  const tokenHash = hashSessionToken(sessionToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      id: randomUUID(),
      userId,
      tokenHash,
      expiresAt,
    },
  });
  return sessionToken;
}

export async function getSessionUser(token: string) {
  const hashToken = hashSessionToken(token);
  const session = await prisma.session.findUnique({
    where: {
      tokenHash: hashToken,
    },
    select: {
      expiresAt: true,
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
        },
      },
    },
  });
  if (!session) {
    return null;
  }
  if (session.expiresAt <= new Date()) {
    return null;
  }
  return session.user;
}

export async function deleteSession(token: string) {
  const hashToken = hashSessionToken(token);
  const session = await prisma.session.deleteMany({
    where: {
      tokenHash: hashToken,
    },
  });
  if (session.count == 0) {
    throw new AppError("Unauthorized", 400);
  }
}
