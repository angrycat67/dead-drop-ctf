import { z } from "zod";

// India-format phone: optional +91, then 10 digits starting 6-9.
const indiaPhone = z
  .string()
  .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit phone number");

// Explicit upper bounds on every free-text field — not for XSS (React
// already escapes JSX text content by default), but so a malicious or
// broken client can't write arbitrarily large rows into the database.
const MAX_NAME = 100;
const MAX_COLLEGE = 150;
const MAX_EMAIL = 254; // RFC 5321 practical limit

const memberSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(MAX_NAME),
  college: z.string().trim().min(1, "College is required").max(MAX_COLLEGE),
  collegeEmail: z.string().trim().email("Enter a valid college email").max(MAX_EMAIL),
  phone: z.union([indiaPhone, z.literal("")]).optional(),
});

const captainSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(MAX_NAME),
  college: z.string().trim().min(1, "College is required").max(MAX_COLLEGE),
  collegeEmail: z.string().trim().email("Enter a valid college email").max(MAX_EMAIL),
  phone: indiaPhone,
});

export const registrationDetailsSchema = z.object({
  teamName: z.string().trim().min(1, "Team name is required").max(60),
  captain: captainSchema,
  // Minimum 2 members total (captain + 1), maximum 3 (captain + 2). No solo teams.
  members: z
    .array(memberSchema)
    .min(1, "At least 2 members required (captain + 1 member)")
    .max(2, "A team is at most 3 people including the captain"),
});

export const registrationSchema = registrationDetailsSchema.extend({
  // The URL string itself is also bounded — Vercel Blob URLs are a known
  // fixed shape, nowhere near this long. Anything wildly longer than
  // expected is either a bug or someone testing the boundary.
  paymentScreenshotUrl: z.string().url("Upload your payment screenshot").max(2048),
  // Honeypot — real users never fill this in. Reject silently if it's set.
  website: z.string().max(0).optional(),
});

export type RegistrationDetailsInput = z.infer<typeof registrationDetailsSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;

// Enforced BOTH client-side (fast feedback, skip the upload attempt) and
// server-side in app/register/actions.ts (never trust the client — see
// lib/security/fileSignature.ts for the server-side check, which verifies
// actual file bytes, not just this declared MIME type).
export const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024; // 5MB
export const ACCEPTED_SCREENSHOT_TYPES = ["image/jpeg", "image/png", "image/webp"];
