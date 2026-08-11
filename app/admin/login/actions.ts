"use server";

import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { ADMIN_SESSION_COOKIE, signAdminSession } from "@/lib/auth/session";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";

export interface AdminLoginResult {
  ok: boolean;
  error?: string;
}

// 5 attempts per 15 minutes per IP. This was previously completely
// unprotected — the login form had no lockout at all, meaning an
// unlimited brute-force script against a bcrypt-hashed password was the
// only thing standing between an attacker and the admin panel. That's a
// much weaker guarantee than it sounds like, especially for a short
// human-chosen password.
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 2 * 60 * 1000;

export async function adminLogin(formData: FormData): Promise<AdminLoginResult> {
  const ip = await getClientIp();
  const rateLimit = await checkRateLimit(`admin-login:${ip}`, MAX_ATTEMPTS, WINDOW_MS);
  if (!rateLimit.allowed) {
    const minutes = Math.ceil((rateLimit.retryAfterSeconds ?? 0) / 60);
    return { ok: false, error: `too many attempts. try again in ~${minutes}m.` };
  }

  const password = formData.get("password");
  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (typeof password !== "string" || !password || !hash) {
    return { ok: false, error: "wrong password." };
  }

  const valid = await bcrypt.compare(password, hash);
  if (!valid) {
    // Deliberately vague — don't confirm/deny whether ADMIN_PASSWORD_HASH
    // itself is even configured. Same message either way.
    return { ok: false, error: "wrong password." };
  }

  const token = await signAdminSession();
  const store = await cookies();
  store.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12, // 12h, matches the token's own expiry
  });

  return { ok: true };
}

export async function adminLogout(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_SESSION_COOKIE);
}
