"use server";

import { prisma } from "@/lib/prisma";
import { sponsorInquirySchema } from "@/lib/validation/sponsor";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";

export interface SponsorInquiryResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

const MAX_ATTEMPTS = 8;
const WINDOW_MS = 2 * 60 * 1000;

/**
 * No email notification (that feature was deliberately dropped — PRD §9) —
 * this just persists the inquiry. The organizer checks new ones in
 * /admin, and the sponsor page also shows a direct contact as a backup
 * so nobody's solely relying on this form being checked promptly.
 */
export async function submitSponsorInquiry(formData: FormData): Promise<SponsorInquiryResult> {
  const ip = await getClientIp();
  const rateLimit = await checkRateLimit(`sponsor:${ip}`, MAX_ATTEMPTS, WINDOW_MS);
  if (!rateLimit.allowed) {
    const minutes = Math.ceil((rateLimit.retryAfterSeconds ?? 0) / 60);
    return { ok: false, error: `Too many attempts — try again in ~${minutes}m.` };
  }

  if (formData.get("website")) {
    return { ok: false, error: "Submission rejected." };
  }

  const parsed = sponsorInquirySchema.safeParse({
    orgName: formData.get("orgName"),
    contactName: formData.get("contactName"),
    email: formData.get("email"),
    message: formData.get("message") || undefined,
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: "Some fields need a second look.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    await prisma.sponsorInquiry.create({ data: parsed.data });
  } catch {
    return { ok: false, error: "Couldn't send that — try again, or use the direct contact below." };
  }

  return { ok: true };
}
