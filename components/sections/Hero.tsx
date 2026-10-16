import Link from "next/link";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/config/event";
import { MobileAsciiBanner } from "@/components/ui/MobileAsciiBanner";
import { DesktopAsciiBanner } from "@/components/ui/DesktopAsciiBanner";

export function Hero() {

  return (
    <section className="relative mx-auto flex max-w-4xl flex-col items-center justify-center text-center px-4 py-12 sm:py-20 space-y-6">
      {/* Top Protocol Status Bar */}
      <div className="flex items-center justify-center font-[var(--font-data)] text-xs">
        <span className="inline-flex items-center gap-2 border border-signal-green/30 bg-signal-green/10 px-3 py-1 text-signal-green font-semibold">
          <span className="h-2 w-2 rounded-full bg-signal-green animate-pulse" />
          SYSTEM_ONLINE // PROTOCOL_READY
        </span>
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
      <div className="w-full max-w-md lg:max-w-2xl md:max-w-xl border border-static-grey/30 bg-[#0a0a0a] p-5 mx-auto">
        <div className="flex items-center justify-between text-xs text-static-grey/70 border-b border-static-grey/20 pb-3 mb-4 font-mono">
          <span className="flex items-center gap-1.5 text-signal-green">
            <span>$ countdown --target=event</span>
          </span>
          <span className="text-[10px] text-corruption-violet">[LIVE_TIMER]</span>
        </div>

        <CountdownTimer targetDate={EVENT_CONFIG.date.isoDate} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-[var(--font-display)]">
        <Link
          href="/register"
          className="inline-flex items-center gap-2 border border-corruption-violet bg-corruption-violet px-6 py-3 text-sm font-bold text-void hover:bg-transparent hover:text-corruption-violet transition-colors"
        >
          <span>./register</span>
          <ArrowRight size={16} />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 border border-static-grey/40 bg-static-grey/5 px-6 py-3 text-sm font-bold text-signal-white hover:border-signal-green hover:bg-signal-green/10 hover:text-signal-green transition-colors"
        >
          <span>./contact</span>
        </Link>
      </div>
    </section>
  );
}


