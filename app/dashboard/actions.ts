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

  const normalizedCode = code.trim().toUpperCase();

  // DD-XXXXXX format is exactly 9 characters long (DD- + 6 chars). Fast path rejection.
  if (normalizedCode.length !== 9 || !normalizedCode.startsWith("DD-")) {
    return { ok: false, error: "Access code not found. Check for typos." };
  }

  const trimmedCode = code.trim();
  const count = await prisma.team.count({
    where: {
      OR: [
        { accessCode: normalizedCode },
        { accessCode: trimmedCode },
      ]
    },
  });

  if (count === 0) {
    return { ok: false, error: "Access code not found. Check for typos." };
  }

  return { ok: true };
}
