/**
 * Resizes/compresses an image in the browser before it's uploaded — keeps
 * payment screenshots small so Vercel Blob's free 1GB goes further and the
 * admin table's thumbnails load fast. Design Doc §9 / Tech Doc §5.
 */
export async function compressImage(
  file: File,
  { maxWidth = 800, quality = 0.8 }: { maxWidth?: number; quality?: number } = {},
): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxWidth / bitmap.width);
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return file; // canvas unsupported — fall back to the original file

  ctx.drawImage(bitmap, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", quality),
  );
  if (!blob) return file;

  const newName = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return new File([blob], newName, { type: "image/webp" });
}
