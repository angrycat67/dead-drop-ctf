import { z } from "zod";

export const sponsorInquirySchema = z.object({
  orgName: z.string().trim().min(1, "Organization name is required").max(150),
  contactName: z.string().trim().min(1, "Contact name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(254),
  message: z.string().trim().max(2000).optional(),
  // Honeypot, same pattern as the registration form.
  website: z.string().max(0).optional(),
});

export type SponsorInquiryInput = z.infer<typeof sponsorInquirySchema>;
