"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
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

    router.push(`/dashboard/${trimmed}`);
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-24">
      <TerminalWindow title="$ ./dashboard --lookup" maxWidth="2xl" minHeight="md">
        <div className="flex grow flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <h1 className="mt-1 font-[var(--font-display)] text-xl font-bold text-signal-white">
                CHECK REGISTRATION STATUS
              </h1>
              <p className="mt-1 font-[var(--font-data)] text-xs text-static-grey/70">
                # Enter the access code assigned to your team upon registration
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div>
                <label
                  className="mb-2 block font-[var(--font-data)] text-xs text-static-grey/90"
                  htmlFor="teamCode"
                >
                  access_code
                </label>
                <input
                  id="teamCode"
                  type="text"
                  autoFocus
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. DD-A1B2C3"
                  className="w-full border border-static-grey/30 bg-[#050505] px-3 py-2.5 font-[var(--font-data)] text-sm uppercase tracking-wider text-signal-white placeholder:text-static-grey/40 focus:border-signal-green focus:outline-none transition-colors"
                />
              </div>

              {error && (
                <p className="font-[var(--font-data)] text-xs text-corruption-violet">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="border border-corruption-violet bg-corruption-violet px-6 py-2.5 font-[var(--font-display)] text-sm font-bold text-void transition-colors hover:bg-transparent hover:text-corruption-violet disabled:opacity-50"
                >
                  {submitting ? "LOCATING…" : "./lookup"}
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/")}
                  disabled={submitting}
                  className="border border-static-grey/40 px-5 py-2.5 font-[var(--font-display)] text-sm text-static-grey hover:text-signal-white disabled:opacity-50"
                >
                  ← home
                </button>
              </div>
            </form>
          </div>

          <p className="border-t border-static-grey/20 pt-4 font-[var(--font-data)] text-xs text-static-grey/50">
            # Lost your access code? Contact CTF organizers with your team name.
          </p>
        </div>
      </TerminalWindow>
    </div>
  );
}
