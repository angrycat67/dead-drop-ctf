import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { MapPin } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/config/event";

export function Hero() {
  const dateDisplay = EVENT_CONFIG.date.isTBA
    ? "DATE TBA"
    : EVENT_CONFIG.date.displayText;

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:py-24">
      <div className="flex items-center gap-2">
        <MapPin size={16} className="flex-shrink-0 text-alert-red" />
        <a
          href={EVENT_CONFIG.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-[var(--font-data)] text-sm text-corruption-violet hover:underline"
        >
          {EVENT_CONFIG.venue.fullLocation}
        </a>
      </div>

      {/* ASCII title — split across two lines to avoid horizontal overflow */}
      <pre
        className="font-[var(--font-data)] text-signal-green leading-[1.15] text-[0.35rem] sm:text-[0.55rem] md:text-[0.7rem] lg:text-[0.85rem] overflow-hidden max-w-full select-none"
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
      <h1 className="sr-only">DEAD DROP CTF</h1>

      <p className="font-[var(--font-data)] text-sm text-static-grey">
        {dateDisplay} · {EVENT_CONFIG.venue.name.toUpperCase()} · {EVENT_CONFIG.runtime.durationText}
      </p>

      <div className="w-full max-w-xl">
        <CountdownTimer targetDate={EVENT_CONFIG.date.isoDate} />
      </div>

      <div className="flex flex-wrap gap-4">
        <a
          href="/register"
          className="border border-corruption-violet bg-corruption-violet px-6 py-3 font-[var(--font-display)] text-sm font-bold text-void hover:bg-transparent hover:text-corruption-violet"
        >
          ./register →
        </a>
        <a
          href="/dashboard"
          className="border border-static-grey/50 px-6 py-3 font-[var(--font-display)] text-sm text-static-grey hover:border-signal-green hover:text-signal-green"
        >
          ./status
        </a>
      </div>
    </section>
  );
}
