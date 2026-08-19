import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { MapPin, ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/config/event";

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

      {/* Mobile ASCII Banner (2 lines - large & readable on small screens) */}
      <pre
        className="block sm:hidden font-[var(--font-data)] text-signal-green leading-[1.15] text-[0.50rem] xs:text-[0.60rem] pt-2 pb-4 select-none mx-auto"
        aria-label="DEAD DROP CTF"
      >{`██████╗ ███████╗ █████╗ ██████╗     ██████╗ ██████╗  ██████╗ ██████╗
██╔══██╗██╔════╝██╔══██╗██╔══██╗    ██╔══██╗██╔══██╗██╔═══██╗██╔══██╗
██║  ██║█████╗  ███████║██║  ██║    ██║  ██║██████╔╝██║   ██║██████╔╝
██║  ██║██╔══╝  ██╔══██║██║  ██║    ██║  ██║██╔══██╗██║   ██║██╔═══╝
██████╔╝███████╗██║  ██║██████╔╝    ██████╔╝██║  ██║╚██████╔╝██║
╚═════╝ ╚══════╝╚═╝  ╚═╝╚═════╝     ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚═╝

 ██████╗████████╗███████╗
██╔════╝╚══██╔══╝██╔════╝
██║        ██║   █████╗
██║        ██║   ██╔══╝
╚██████╗   ██║   ██║
 ╚═════╝   ╚═╝   ╚═╝`}</pre>

      {/* Desktop ASCII Banner (1 line) */}
      <pre
        className="hidden sm:block font-[var(--font-data)] text-signal-green leading-[1.15] sm:text-[0.6rem] md:text-[0.68rem] lg:text-[0.7rem] pt-4 pb-6 overflow-x-auto select-none max-w-full mx-auto"
        aria-label="DEAD DROP CTF"
      >{`██████╗ ███████╗ █████╗ ██████╗     ██████╗ ██████╗  ██████╗ ██████╗     ██████╗████████╗███████╗
██╔══██╗██╔════╝██╔══██╗██╔══██╗    ██╔══██╗██╔══██╗██╔═══██╗██╔══██╗    ██╔════╝╚══██╔══╝██╔════╝
██║  ██║█████╗  ███████║██║  ██║    ██║  ██║██████╔╝██║   ██║██████╔╝    ██║        ██║   █████╗  
██║  ██║██╔══╝  ██╔══██║██║  ██║    ██║  ██║██╔══██╗██║   ██║██╔═══╝     ██║        ██║   ██╔══╝  
██████╔╝███████╗██║  ██║██████╔╝    ██████╔╝██║  ██║╚██████╔╝██║         ╚██████╗   ██║   ██║     
╚═════╝ ╚══════╝╚═╝  ╚═╝╚═════╝     ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚═╝          ╚═════╝   ╚═╝   ╚═╝     `}</pre>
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

      {/* Action CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-[var(--font-display)]">
        <a
          href="/register"
          className="inline-flex items-center gap-2 border border-corruption-violet bg-corruption-violet px-6 py-3 text-sm font-bold text-void hover:bg-transparent hover:text-corruption-violet transition-colors"
        >
          <span>./register</span>
          <ArrowRight size={16} />
        </a>
        <a
          href="/status"
          className="border border-static-grey/40 bg-[#0a0a0a] px-6 py-3 text-sm font-semibold text-static-grey hover:border-signal-green hover:text-signal-green transition-colors"
        >
          ./status
        </a>
      </div>
    </section>
  );
}


