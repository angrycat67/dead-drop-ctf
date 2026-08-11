"use client";

import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API can fail (permissions, non-secure context) — the
      // code/link is still visible on screen as a fallback either way.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="border border-signal-green px-4 py-2 font-[var(--font-display)] text-sm text-signal-green hover:bg-signal-green hover:text-void"
    >
      {copied ? "COPIED ✓" : "COPY LINK"}
    </button>
  );
}
