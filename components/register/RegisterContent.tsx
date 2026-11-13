"use client";

import Link from "next/link";
import { ExternalLink, Users, Clock, MapPin, AlertOctagon } from "lucide-react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { EVENT_CONFIG } from "@/lib/config/event";
import { useRegistrationStatus } from "@/lib/hooks/useRegistrationStatus";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScihDGmiS8qqAo9-8ZwDpPHUTQ8jUAeBFXL_syJkFxIbsSWMA/viewform?usp=header";

export function RegisterContent() {
  const { isClosed } = useRegistrationStatus();

  if (isClosed) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-24">
        <TerminalWindow title="$ ./register --status" maxWidth="2xl">
          <div className="space-y-6 font-[var(--font-data)] text-center py-6 sm:py-10">
            {/* Offline Alert Badge */}
            <div className="inline-flex items-center gap-2 border border-red-500/40 bg-red-500/10 px-4 py-1.5 text-xs text-red-500 font-bold uppercase tracking-widest font-mono">
              <AlertOctagon size={14} className="text-red-500" />
              <span>REGISTRATION_OFFLINE // DEADLINE_REACHED</span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="font-[var(--font-display)] text-2xl sm:text-4xl font-extrabold uppercase tracking-wider text-red-500 animate-pulse drop-shadow-[0_0_12px_rgba(239,68,68,0.3)]">
                Registration Closed
              </h1>
              <p className="mt-3 font-[var(--font-data)] text-xs sm:text-sm text-static-grey/80 max-w-md mx-auto leading-relaxed">
                The registration deadline was{" "}
                <span className="text-signal-white font-semibold">
                  {EVENT_CONFIG.registration?.deadlineText ?? "19 November 2026, 00:00 IST"}
                </span>
                . The registration portal is now closed and no further team entries can be accepted.
              </p>
            </div>

            {/* Diagnostic / Summary Box */}
            <div className="border border-static-grey/20 bg-[#050505] p-5 max-w-md mx-auto text-left space-y-2.5 text-xs font-mono">
              <div className="flex justify-between border-b border-static-grey/10 pb-2">
                <span className="text-static-grey">PROTOCOL</span>
                <span className="text-signal-green">DEAD_DROP_CTF</span>
              </div>
              <div className="flex justify-between border-b border-static-grey/10 pb-2">
                <span className="text-static-grey">REGISTRATION</span>
                <span className="text-red-500 font-bold">CLOSED</span>
              </div>
              <div className="flex justify-between border-b border-static-grey/10 pb-2">
                <span className="text-static-grey">DEADLINE</span>
                <span className="text-signal-white">
                  {EVENT_CONFIG.registration?.deadlineText ?? "19 November 2026, 00:00 IST"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-static-grey">EVENT DATE</span>
                <span className="text-signal-white">{EVENT_CONFIG.date.displayText}</span>
              </div>
            </div>

            {/* Navigation Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-corruption-violet bg-corruption-violet px-8 py-3 text-sm font-bold text-void hover:bg-transparent hover:text-corruption-violet transition-colors font-[var(--font-display)]"
              >
                <span>← ./home</span>
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-static-grey/40 bg-static-grey/5 px-8 py-3 text-sm font-bold text-signal-white hover:bg-transparent hover:text-signal-white transition-colors font-[var(--font-display)]"
              >
                <span>./contact</span>
              </Link>
            </div>
          </div>
        </TerminalWindow>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-24">
      <TerminalWindow title="$ ./register --init" maxWidth="3xl">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-signal-white">
              REGISTER YOUR TEAM
            </h1>
            <p className="mt-2 font-[var(--font-data)] text-xs text-static-grey/70">
              # Registration is handled via Google Forms. Payment is collected separately by the college.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-mono text-red-400 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
              <span>REGISTRATIONS CLOSING: {EVENT_CONFIG.registration?.deadlineText ?? "19 November 2026, 00:00 IST"}</span>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border border-static-grey/20 bg-[#050505] p-4 space-y-1">
              <div className="flex items-center gap-2 text-corruption-violet font-[var(--font-data)] text-xs font-semibold">
                <Users size={14} />
                <span>TEAM_SIZE</span>
              </div>
              <p className="font-[var(--font-data)] text-sm text-signal-white">{EVENT_CONFIG.teamSize}</p>
            </div>

            <div className="border border-static-grey/20 bg-[#050505] p-4 space-y-1">
              <div className="flex items-center gap-2 text-corruption-violet font-[var(--font-data)] text-xs font-semibold">
                <Clock size={14} />
                <span>EVENT_DATE</span>
              </div>
              <p className="font-[var(--font-data)] text-sm text-signal-white">
                {EVENT_CONFIG.date.isTBA ? "TBA" : EVENT_CONFIG.date.displayText}
              </p>
            </div>

            <div className="border border-static-grey/20 bg-[#050505] p-4 space-y-1">
              <div className="flex items-center gap-2 text-corruption-violet font-[var(--font-data)] text-xs font-semibold">
                <MapPin size={14} />
                <span>VENUE</span>
              </div>
              <p className="font-[var(--font-data)] text-sm text-signal-white">{EVENT_CONFIG.venue.name}</p>
            </div>
          </div>

          {/* Instructions */}
          <div className="border-l-2 border-signal-green/40 pl-4 space-y-3">
            <p className="font-[var(--font-data)] text-sm text-static-grey">
              <span className="text-signal-green font-semibold">1.</span>{" "}
              Click the button below to open the registration form.
            </p>
            <p className="font-[var(--font-data)] text-sm text-static-grey">
              <span className="text-signal-green font-semibold">2.</span>{" "}
              Fill in your team name, member details, and college information.
            </p>
            <p className="font-[var(--font-data)] text-sm text-static-grey">
              <span className="text-signal-green font-semibold">3.</span>{" "}
              Payment of ₹300 per team will be collected by the college separately.
            </p>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col items-center gap-4 pt-2">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-corruption-violet bg-corruption-violet px-8 py-3.5 font-[var(--font-display)] text-sm font-bold text-void transition-colors hover:bg-transparent hover:text-corruption-violet"
            >
              <span>OPEN REGISTRATION FORM</span>
              <ExternalLink size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="font-[var(--font-data)] text-[11px] text-static-grey/50">
              Opens Google Forms in a new tab
            </p>
          </div>

          {/* Divider + footer links */}
          <div className="border-t border-static-grey/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-[var(--font-data)] text-xs text-static-grey">
            <div className="flex items-center gap-4">
              <Link href="/" className="hover:text-signal-white transition-colors">
                ← ./home
              </Link>
              <Link href="/contact" className="hover:text-signal-white transition-colors">
                ./contact
              </Link>
            </div>
            <p className="text-static-grey/50 text-[11px]">
              Questions? Visit the{" "}
              <Link href="/contact" className="text-signal-green hover:underline">contact page</Link>.
            </p>
          </div>
        </div>
      </TerminalWindow>
    </div>
  );
}

