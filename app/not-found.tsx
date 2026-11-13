"use client";

import Link from "next/link";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { AlertOctagon, Home, Activity, UserPlus } from "lucide-react";
import { useRegistrationStatus } from "@/lib/hooks/useRegistrationStatus";

export default function NotFound() {
  const { isClosed } = useRegistrationStatus();

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-signal-white">
      <NavBar />

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:py-24">
        <TerminalWindow title="$ ping ./requested_target" maxWidth="2xl" className="w-full">
          <div className="space-y-6 font-[var(--font-data)]">
            {/* Header Status */}
            <div className="flex items-center gap-2 text-alert-red">
              <AlertOctagon size={18} />
              <span className="text-xs uppercase tracking-widest font-mono">
                [ERR_404 // TARGET_UNREACHABLE]
              </span>
            </div>

            {/* Heading */}
            <div>
              <h1 className="mt-2 font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-wide text-signal-white">
                PAGE NOT FOUND
              </h1>
            </div>

            {/* Terminal Diagnostic Log */}
            <div className="border-l-2 border-alert-red/50 bg-[#000]/60 p-4 text-xs font-mono space-y-1.5 text-static-grey/90">
              <div className="text-alert-red">
                $ GET /requested_route HTTP/1.1
              </div>
              <div className="text-static-grey/70">
                [SYS_LOG] Routing table lookup failed.
              </div>
              <div className="text-static-grey/70">
                [SYS_LOG] Packet loss: 100% (No broadcast signal detected).
              </div>
              <div className="text-signal-green/80">
                [SYS_RECOVERY] Re-route to active network node:
              </div>
            </div>

            {/* Navigation Actions */}
            <div className={`grid grid-cols-1 ${isClosed ? "sm:grid-cols-2" : "sm:grid-cols-3"} gap-3 pt-2`}>
              <Link
                href="/"
                className="flex items-center justify-center gap-2 border border-corruption-violet bg-corruption-violet/10 px-4 py-2.5 text-xs text-corruption-violet transition-colors hover:bg-corruption-violet hover:text-void font-semibold"
              >
                <Home size={14} />
                ./home
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 border border-static-grey/30 bg-[#111] px-4 py-2.5 text-xs text-static-grey transition-colors hover:border-signal-green hover:text-signal-green font-mono"
              >
                <Activity size={14} />
                ./contact
              </Link>
              {!isClosed && (
                <Link
                  href="/register"
                  className="flex items-center justify-center gap-2 border border-static-grey/30 bg-[#111] px-4 py-2.5 text-xs text-static-grey transition-colors hover:border-signal-green hover:text-signal-green font-mono"
                >
                  <UserPlus size={14} />
                  ./register
                </Link>
              )}
            </div>
          </div>
        </TerminalWindow>
      </main>

      <Footer />
    </div>
  );
}
