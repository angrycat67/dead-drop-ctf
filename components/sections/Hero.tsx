import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { EncryptedText } from "@/components/ui/EncryptedText";

const EVENT_DATE = process.env.NEXT_PUBLIC_EVENT_DATE ?? "2026-11-02T09:00:00+05:30";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-20 sm:py-28">
      <EncryptedText
        as="p"
        text="> SIGNAL DETECTED..."
        className="font-[var(--font-display)] text-sm text-signal-green"
        delay={100}
        duration={500}
      />

      <EncryptedText
        as="h1"
        text="DEAD DROP CTF"
        className="font-[var(--font-display)] text-5xl font-extrabold leading-none text-signal-white sm:text-6xl md:text-7xl"
        delay={300}
        duration={1100}
      />

      <p className="font-[var(--font-data)] text-sm text-static-grey sm:text-base">
        02 NOV 2026 · ACHARYA CAMPUS · 10-12HR JEOPARDY
      </p>

      <div className="w-full max-w-xl">
        <CountdownTimer targetDate={EVENT_DATE} />
      </div>

      <div className="flex flex-wrap gap-4">
        <a
          href="/register"
          className="border border-signal-green bg-signal-green px-6 py-3 font-[var(--font-display)] text-sm font-bold text-void hover:bg-transparent hover:text-signal-green"
        >
          REGISTER NOW →
        </a>
        <a
          href="#details"
          className="border border-static-grey/50 px-6 py-3 font-[var(--font-display)] text-sm text-static-grey hover:border-signal-green hover:text-signal-green"
        >
          ↓ VIEW DETAILS
        </a>
      </div>
    </section>
  );
}
