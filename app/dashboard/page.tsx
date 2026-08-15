"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { EncryptedText } from "@/components/ui/EncryptedText";

import { verifyAccessCode } from "./actions";

export default function CheckStatusPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) {
      setError("Enter your team access code.");
      return;
    }

    setSubmitting(true);
    setError(null);

    const result = await verifyAccessCode(trimmed);

    if (!result.ok) {
      setError(result.error!);
      setSubmitting(false);
      return;
    }

    // Use the trimmed code as entered, since verifyAccessCode already handles case variations
    router.push(`/dashboard/${trimmed}`);
  };

  return (
    <div className="relative mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-4">
        <EncryptedText
          as="p"
          text="> SECURE CHANNEL LOOKUP"
          className="font-[var(--font-display)] text-sm text-signal-green"
          delay={0}
          duration={600}
        />
        <EncryptedText
          as="h1"
          text="CHECK YOUR STATUS"
          className="mt-3 font-[var(--font-display)] text-3xl font-bold text-signal-white sm:text-4xl"
          delay={200}
          duration={800}
        />
        <p className="mt-4 text-static-grey">
          Enter the access code you received after registering.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 w-full space-y-4">
          <div>
            <label
              className="mb-1 block font-[var(--font-data)] text-xs text-static-grey"
              htmlFor="teamCode"
            >
              Access Code
            </label>
            <input
              id="teamCode"
              type="text"
              autoFocus
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. DD-A1B2C3"
              className="w-full border border-signal-green/50 bg-transparent px-3 py-2 font-[var(--font-data)] text-signal-white placeholder:text-static-grey/40 focus:border-signal-green focus:outline-none"
            />
          </div>

          {error && (
            <p className="font-[var(--font-data)] text-sm text-corruption-violet">
              &gt; {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="border border-signal-green px-6 py-3 font-[var(--font-display)] text-sm font-bold text-signal-green hover:bg-signal-green hover:text-void disabled:opacity-50"
            >
              {submitting ? "LOCATING…" : "LOOK UP →"}
            </button>
            <Link
              href="/"
              className="font-[var(--font-display)] text-sm text-static-grey hover:text-signal-green"
            >
              ← back to signal
            </Link>
          </div>
          <p className="mt-6 text-xs text-static-grey">
            Lost the code? Contact organizers directly.
          </p>
        </form>
      </div>
  );
}
