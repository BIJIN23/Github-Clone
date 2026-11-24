import { AppError } from "./AppError.js";

export function parseId(value: string | string[]): number {
  if (typeof value !== "string") {
    throw new AppError("Invalid project ID", 400);
  }

  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new AppError("Invalid project ID", 400);
  }

  return id;
}
