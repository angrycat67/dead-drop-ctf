import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ArrowRight, Users, Clock, MapPin } from "lucide-react";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { EVENT_CONFIG } from "@/lib/config/event";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScihDGmiS8qqAo9-8ZwDpPHUTQ8jUAeBFXL_syJkFxIbsSWMA/viewform?usp=header";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Register your team for Dead Drop CTF at Acharya Institute of Technology. Teams of 2-3 members.",
};

export default function RegisterPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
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
      </main>
      <Footer />
    </>
  );
}
