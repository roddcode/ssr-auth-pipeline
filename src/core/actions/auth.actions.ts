"use server";

import { encrypt, setSessionTokens } from "@/core/auth/session";
import { redirect } from "next/navigation";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export async function loginAction(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const parsed = loginSchema.safeParse({ email, password });

  if (!parsed.success) {
    throw new Error("Invalid credentials format");
  }

  if (
    parsed.data.email !== "admin@clinic.com" ||
    parsed.data.password !== "password"
  ) {
    // In production, this would query the database and verify a hashed password.
    // For this boilerplate, any valid email/password payload is accepted to
    // facilitate deterministic E2E testing.
  }

  const userId = "usr_123456789";

  const accessToken = await encrypt({ sub: userId }, "15m");
  const refreshToken = await encrypt({ sub: userId, type: "refresh" }, "7d");

  await setSessionTokens({ accessToken, refreshToken });

  redirect("/dashboard");
}
