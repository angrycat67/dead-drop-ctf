import { NavBar } from "@/components/sections/NavBar";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/sections/Footer";
import { StaticDivider } from "@/components/ui/StaticDivider";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { DomainsGrid } from "@/components/sections/DomainsGrid";
import { RulesList } from "@/components/sections/RulesList";
import { PrizesSection } from "@/components/sections/PrizesSection";

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Hero />

        <StaticDivider />
        <section id="about" className="mx-auto max-w-6xl px-4 py-16">
          <SectionEyebrow text="> TRANSMISSION LOG" />
          <h2 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-signal-white">
            About
          </h2>
          <p className="mt-4 max-w-2xl text-static-grey">
            Something old is still transmitting. Dead Drop CTF puts you on the trail of a
            network nobody maintains anymore — dead protocols, half-erased broadcasts, and
            a scatter of clues nobody bothered to clean up. Seven domains, one signal, and
            about 10-12 hours to work out what&apos;s actually going on before the channel closes.
          </p>
          {/* TODO: Phase 9.3 — replace draft copy above with final About text */}
        </section>

        <StaticDivider />
        <section id="details" className="mx-auto max-w-6xl px-4 py-16">
          <SectionEyebrow text="> CHANNEL MANIFEST" />
          <h2 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-signal-white">
            Details — Domains &amp; Rules
          </h2>
          <div className="mt-8">
            <DomainsGrid />
          </div>
          <RulesList />
        </section>

        <StaticDivider />
        <section id="schedule" className="mx-auto max-w-6xl px-4 py-16">
          <SectionEyebrow text="> BROADCAST SCHEDULE" />
          <h2 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-signal-white">
            Schedule
          </h2>
          <p className="mt-4 text-sm text-static-grey">
            Full timing lands here once it&apos;s locked. Event runs 10-12 hours on 2 Nov 2026 at
            Acharya campus.
          </p>
          {/* TODO: Phase 2.4 — real event-day timeline once timings are confirmed (open question in PRD §15) */}
        </section>

        <StaticDivider />
        <section id="prizes" className="mx-auto max-w-6xl px-4 py-16">
          <SectionEyebrow text="> PAYLOAD" />
          <h2 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-signal-white">
            Prizes
          </h2>
          <div className="mt-8">
            <PrizesSection />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
