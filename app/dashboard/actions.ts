"use server";

import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";

export interface VerifyCodeResult {
  ok: boolean;
  error?: string;
}

const MAX_ATTEMPTS = 10;
const WINDOW_MS = 2 * 60 * 1000;

export async function verifyAccessCode(code: string): Promise<VerifyCodeResult> {
  const ip = await getClientIp();
  const rateLimit = await checkRateLimit(`check-status:${ip}`, MAX_ATTEMPTS, WINDOW_MS);
  
  if (!rateLimit.allowed) {
    const minutes = Math.ceil((rateLimit.retryAfterSeconds ?? 0) / 60);
    return { ok: false, error: `Too many attempts. Try again in ~${minutes}m.` };
  }

  // AIT-XXXXXX format is exactly 10 characters long. Fast path rejection.
  if (code.length !== 10 || !code.toUpperCase().startsWith("DD-")) {
    return { ok: false, error: "Access code not found. Check for typos." };
  }

  // count() is the cheapest possible query since it doesn't return data
  const count = await prisma.team.count({
    where: { accessCode: code },
  });

  if (count === 0) {
    return { ok: false, error: "Access code not found. Check for typos." };
  }

  return { ok: true };
}
