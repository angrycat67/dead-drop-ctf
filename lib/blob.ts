import { put } from "@vercel/blob";
import { detectImageType } from "@/lib/security/fileSignature";
import { MAX_SCREENSHOT_BYTES } from "@/lib/validation/registration";

export class InvalidScreenshotError extends Error {}

/**
 * Uploads a payment screenshot to Vercel Blob and returns its public URL.
 *
 * Security notes (this used to just trust the client entirely):
 * - The real file type is detected from its actual bytes (fileSignature.ts),
 *   never from the client-supplied `file.type` or filename — both are
 *   attacker-controlled. A file that isn't a genuine JPEG/PNG/WebP is
 *   rejected here even if the browser's file picker let it through.
 * - Size is re-checked server-side — the client-side check in the
 *   RegisterWizard is just for fast UX feedback, not enforcement.
 * - The original filename is discarded entirely and replaced with a
 *   random one plus the *detected* (not claimed) extension, so there's no
 *   path-traversal or filename-injection surface at all.
 * - `contentType` is set explicitly from the detected type, not passed
 *   through from the client — this is what stops the file from ever being
 *   served with a browser-exploitable Content-Type like `text/html`.
 */
export async function uploadPaymentScreenshot(file: File): Promise<string> {
  if (file.size === 0) {
    throw new InvalidScreenshotError("Empty file.");
  }
  if (file.size > MAX_SCREENSHOT_BYTES) {
    throw new InvalidScreenshotError("File too large.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const detectedType = detectImageType(bytes);
  if (!detectedType) {
    throw new InvalidScreenshotError("File isn't a recognized JPEG, PNG, or WebP image.");
  }

  const extension = detectedType.split("/")[1];
  const safeFilename = `${crypto.randomUUID()}.${extension}`;

  const blob = await put(`payment-screenshots/${safeFilename}`, Buffer.from(bytes), {
    access: "public",
    contentType: detectedType,
    // No addRandomSuffix needed — the UUID filename is already unique and
    // unguessable, and we don't want Blob layering its own suffix onto a
    // name we've already fully controlled.
  });

  return blob.url;
}
