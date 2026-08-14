"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { StaticBackground } from "@/components/ui/StaticBackground";
import { adminLogin } from "@/app/admin/login/actions";

/**
 * This IS the "unauthorized access" screen from Design Doc §6 — there's no
 * separate 403 page. Landing here (whether by guessing the URL or getting
 * redirected by middleware) always shows this in-theme "intrusion" framing;
 * a wrong password just repeats it with an error line, rather than
 * switching to a generic form-validation message.
 */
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
      setError(result.error ?? "wrong password.");
      setSubmitting(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <>
      <StaticBackground heavy />
      <div className="relative mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-4">
        <EncryptedText
          as="p"
          text="> EXTERNAL USER PROTOCOL INITIATED"
          className="font-[var(--font-display)] text-sm text-corruption-violet"
          delay={0}
          duration={600}
        />
        <EncryptedText
          as="h1"
          text="THIS CHANNEL ISN'T FOR YOU"
          className="mt-3 font-[var(--font-display)] text-3xl font-bold text-signal-white sm:text-4xl"
          delay={200}
          duration={800}
        />
        <p className="mt-4 text-static-grey">
          {/* Original copy — deliberately not the borrowed meme image from the
              design references, see Design Doc §6 */}
          Unless you know the password, in which case — go ahead.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 w-full space-y-4">
          <div>
            <label className="mb-1 block font-[var(--font-data)] text-xs text-static-grey" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-corruption-violet/50 bg-transparent px-3 py-2 text-signal-white focus:border-corruption-violet"
            />
          </div>

          {error && (
            <p className="font-[var(--font-data)] text-sm text-corruption-violet">&gt; {error}</p>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="border border-corruption-violet px-6 py-3 font-[var(--font-display)] text-sm font-bold text-corruption-violet hover:bg-corruption-violet hover:text-void disabled:opacity-50"
            >
              {submitting ? "VERIFYING…" : "AUTHENTICATE →"}
            </button>
            <Link
              href="/"
              className="font-[var(--font-display)] text-sm text-static-grey hover:text-signal-green"
            >
              ← back to signal
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}
