/**
 * Detects an image's real type from its first bytes (the file signature /
 * "magic number"), independent of whatever Content-Type or filename the
 * client claims. A client is fully capable of sending a file named
 * "payment.png" with a browser-supplied `type: "image/png"` that is
 * actually an HTML or SVG document — this is the check that catches that,
 * server-side, before the file ever reaches storage.
 *
 * Only JPEG/PNG/WebP are recognized — anything else (including a
 * genuinely valid file of some other type) returns null and gets
 * rejected. Deliberately not comprehensive; a small allowlist is safer
 * than a large one here.
 */
export type DetectedImageType = "image/jpeg" | "image/png" | "image/webp";

export function detectImageType(bytes: Uint8Array): DetectedImageType | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (pngSig.every((byte, i) => bytes[i] === byte)) {
    return "image/png";
  }

  // WebP: "RIFF" .... "WEBP" (bytes 0-3 and 8-11)
  const isRiff = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
  const isWebp = bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  if (isRiff && isWebp) {
    return "image/webp";
  }

  return null;
}
