import type { User } from "../types/user";

export async function login(data: { email: string; password: string }) {
  const response = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Invalid email or password");
  }

  return response.json();
}

export async function getCurrentUser(): Promise<User | null> {
  const response = await fetch("http://localhost:5000/api/auth/me", {
    credentials: "include",
  });
  if (response.status === 401) {
    return null;
  }
  if (!response.ok) {
    throw new Error("Unable to verify session");
  }
  const data: { user: User } = await response.json();
  return data.user;
}

export async function logoutUser(): Promise<void> {
  const response = await fetch("http://localhost:5000/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Logout has failed");
  }
}
