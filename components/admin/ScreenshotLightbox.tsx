"use client";

import { useState } from "react";

/**
 * Click-to-zoom for payment screenshots in /admin — a click-out-to-close
 * overlay is enough at ~30 teams' worth of images, no carousel/gallery
 * library needed.
 */
export function ScreenshotLightbox({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block"
        aria-label="View payment screenshot full-size"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="max-h-64 cursor-zoom-in border border-static-grey/40 transition-colors hover:border-signal-green"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-void/95 p-8"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-full max-w-full border border-signal-green" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-6 top-6 border border-static-grey/50 px-3 py-1.5 font-[var(--font-data)] text-xs text-static-grey hover:border-signal-green hover:text-signal-green"
          >
            CLOSE ✕
          </button>
        </div>
      )}
    </>
  );
}
