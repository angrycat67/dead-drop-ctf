"use server";

import { customAlphabet } from "nanoid";
import { prisma } from "@/lib/prisma";
import { uploadPaymentScreenshot, InvalidScreenshotError } from "@/lib/blob";
import { registrationSchema } from "@/lib/validation/registration";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";

export interface RegistrationResult {
  ok: boolean;
  accessCode?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

// Generous relative to genuine usage (a team might legitimately resubmit
// a couple of times fixing validation errors) but enough to stop a script
// from flooding the database with fake teams and burning through the
// Blob/Neon free tiers. Checked first — before the honeypot check even —
// so it throttles regardless of what else is being attempted.
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 2 * 60 * 1000;

/**
 * Handles the full registration submit: uploads the payment screenshot,
 * validates everything with the shared Zod schema, creates the Team +
 * Members, and returns the access code for the confirmation screen.
 *
 * Takes FormData (not a plain object) because it carries a File — Server
 * Actions handle multipart data natively, no separate upload endpoint
 * needed. PRD §6, Tech Doc §3.
 */
export async function submitRegistration(formData: FormData): Promise<RegistrationResult> {
  const ip = await getClientIp();
  const rateLimit = await checkRateLimit(`register:${ip}`, MAX_ATTEMPTS, WINDOW_MS);
  if (!rateLimit.allowed) {
    const minutes = Math.ceil((rateLimit.retryAfterSeconds ?? 0) / 60);
    return { ok: false, error: `Too many attempts from this connection — try again in ~${minutes}m.` };
  }

  // Honeypot check first, before touching the DB or Blob at all.
  if (formData.get("website")) {
    return { ok: false, error: "Submission rejected." };
  }

  const screenshot = formData.get("paymentScreenshot");
  if (!(screenshot instanceof File) || screenshot.size === 0) {
    return { ok: false, error: "Payment screenshot is required." };
  }

  let paymentScreenshotUrl: string;
  try {
    paymentScreenshotUrl = await uploadPaymentScreenshot(screenshot);
  } catch (err) {
    if (err instanceof InvalidScreenshotError) {
      return { ok: false, error: "That doesn't look like a valid JPG/PNG/WebP screenshot." };
    }
    return { ok: false, error: "Couldn't upload the screenshot — try again." };
  }

  const membersRaw = formData.get("members");
  const parsed = registrationSchema.safeParse({
    teamName: formData.get("teamName"),
    captain: {
      name: formData.get("captainName"),
      college: formData.get("captainCollege"),
      collegeEmail: formData.get("captainEmail"),
      phone: formData.get("captainPhone"),
    },
    members: membersRaw ? JSON.parse(membersRaw.toString()) : [],
    paymentScreenshotUrl,
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: "Some fields need a second look.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { teamName, captain, members } = parsed.data;
  // Generate AIT-XXXXXX format (excluding confusing characters like O, 0, I, 1)
  const generateId = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 6);
  const accessCode = `DD-${generateId()}`;

  try {
    await prisma.team.create({
      data: {
        name: teamName,
        accessCode,
        paymentScreenshotUrl,
        members: {
          create: [
            { ...captain, isCaptain: true },
            ...members.map((m) => ({ ...m, isCaptain: false })),
          ],
        },
      },
    });
  } catch {
    return { ok: false, error: "Couldn't save your registration — try again." };
  }

  return { ok: true, accessCode };
}
