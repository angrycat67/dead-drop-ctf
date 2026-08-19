"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { adminLogin } from "@/app/admin/login/actions";

export function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Please enter a password.");
      return;
    }

    setSubmitting(true);
    setError(null);

    const formData = new FormData();
    formData.set("password", password);
    const result = await adminLogin(formData);

    if (!result.ok) {
      setError(result.error ?? "Authentication failed: invalid root credentials.");
      setSubmitting(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-24">
      <TerminalWindow title="$ sudo ./admin_auth" maxWidth="2xl" minHeight="md">
        <div className="flex grow flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <h1 className="mt-1 font-[var(--font-display)] text-xl font-bold text-signal-white">
                ADMIN PRIVILEGE REQUIRED
              </h1>
              <p className="mt-1 font-[var(--font-data)] text-xs text-static-grey/70">
                # Access denied! This is a restricted area
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div>
                <label
                  className="mb-2 block font-[var(--font-data)] text-xs text-static-grey/90"
                  htmlFor="password"
                >
                  [sudo] password for root:
                </label>
                <input
                  id="password"
                  type="password"
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-static-grey/30 bg-[#050505] px-3 py-2.5 font-[var(--font-data)] text-sm text-signal-white placeholder:text-static-grey/40 focus:border-corruption-violet focus:outline-none transition-colors"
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
                  {submitting ? "AUTHENTICATING…" : "./authenticate"}
                </button>
                <Link
                  href="/"
                  className="font-[var(--font-display)] text-sm text-static-grey hover:text-signal-green transition-colors"
                >
                  ← ./home
                </Link>
              </div>
            </form>
          </div>

          <p className="border-t border-static-grey/20 pt-4 font-[var(--font-data)] text-xs text-corruption-violet/80">
            # Unauthorized access attempts are recorded in transmission logs.
          </p>
        </div>
      </TerminalWindow>
    </div>
  );
}
