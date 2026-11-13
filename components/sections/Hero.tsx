"use client";

import Link from "next/link";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/config/event";
import { MobileAsciiBanner } from "@/components/ui/MobileAsciiBanner";
import { DesktopAsciiBanner } from "@/components/ui/DesktopAsciiBanner";
import { useRegistrationStatus } from "@/lib/hooks/useRegistrationStatus";

export function Hero() {
  const { isClosed } = useRegistrationStatus();

  return (
    <section className="relative mx-auto flex max-w-4xl flex-col items-center justify-center text-center px-4 py-12 sm:py-20 space-y-6">
      {/* Top Protocol Status Bar */}
      <div className="flex items-center justify-center font-[var(--font-data)] text-xs">
        {isClosed ? (
          <span className="inline-flex items-center gap-2 border border-red-500/40 bg-red-500/10 px-3 py-1 text-red-500 font-semibold font-mono">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            REGISTRATION_OFFLINE // PROTOCOL_LOCKED
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 border border-signal-green/30 bg-signal-green/10 px-3 py-1 text-signal-green font-semibold">
            <span className="h-2 w-2 rounded-full bg-signal-green animate-pulse" />
            SYSTEM_ONLINE // PROTOCOL_READY
          </span>
        )}
      </div>

      {/* Mobile Vector ASCII Banner */}
      <div className="block sm:hidden w-full max-w-[340px] xs:max-w-[400px] mx-auto pt-2 pb-4 text-signal-green select-none">
        <MobileAsciiBanner className="w-full h-auto drop-shadow-[0_0_8px_rgba(74,222,128,0.25)]" />
      </div>

      {/* Desktop Vector ASCII Banner */}
      <div className="hidden sm:block w-full max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto pt-4 pb-6 text-signal-green select-none">
        <DesktopAsciiBanner className="w-full h-auto drop-shadow-[0_0_12px_rgba(74,222,128,0.25)]" />
      </div>
      <h1 className="sr-only">DEAD DROP CTF</h1>

      {/* Location Subtitle under ASCII */}
      <div className="flex items-center justify-center gap-2 font-[var(--font-data)] pb-2 text-xs md:text-sm text-corruption-violet">
        ACHARYA INSTITUTES // TECH HABBA '26 // THE BIG O
      </div>

      {/* Countdown Window Box */}
      <div
        className={`w-full max-w-md lg:max-w-2xl md:max-w-xl border ${
          isClosed
            ? "border-red-500/50 shadow-[0_0_24px_rgba(239,68,68,0.15)]"
            : "border-static-grey/30"
        } bg-[#0a0a0a] p-5 mx-auto transition-colors`}
      >
        <div className="flex items-center justify-between text-xs text-static-grey/70 border-b border-static-grey/20 pb-3 mb-4 font-mono">
          <span className={`flex items-center gap-1.5 ${isClosed ? "text-red-500" : "text-signal-green"}`}>
            <span>$ {isClosed ? "status --registration" : "countdown --target=registration"}</span>
          </span>
          <span className={`text-[10px] ${isClosed ? "text-red-500 font-bold" : "text-red-500 font-bold animate-pulse"}`}>
            {isClosed ? "[STATUS: CLOSED]" : "[CLOSING_SOON]"}
          </span>
        </div>

        {isClosed ? (
          <div className="py-6 sm:py-8 flex flex-col items-center justify-center text-center">
            <div className="font-[var(--font-display)] text-2xl sm:text-4xl font-extrabold uppercase tracking-wider text-red-500 animate-pulse drop-shadow-[0_0_12px_rgba(239,68,68,0.35)]">
              Registration closed
            </div>
            <p className="mt-2 font-[var(--font-data)] text-xs text-red-400/80 font-mono uppercase">
              # DEADLINE REACHED ({EVENT_CONFIG.registration?.deadlineText ?? "19 NOV 2026, 00:00 IST"})
            </p>
          </div>
        ) : (
          <CountdownTimer targetDate={EVENT_CONFIG.registration?.deadlineIso ?? EVENT_CONFIG.date?.isoDate} />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-[var(--font-display)]">
        {!isClosed && (
          <Link
            href="/register"
            className="inline-flex items-center gap-2 border border-corruption-violet bg-corruption-violet px-6 py-3 text-sm font-bold text-void hover:bg-transparent hover:text-corruption-violet transition-colors"
          >
            <span>./register</span>
            <ArrowRight size={16} />
          </Link>
        )}
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 border border-static-grey/40 bg-static-grey/5 px-6 py-3 text-sm font-bold text-signal-white hover:bg-transparent hover:text-signal-white transition-colors"
        >
          <span>./contact</span>
        </Link>
      </div>
    </section>
  );
}
