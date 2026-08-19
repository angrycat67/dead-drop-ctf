import { NavBar } from "@/components/sections/NavBar";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/sections/Footer";
import { DomainsGrid } from "@/components/sections/DomainsGrid";
import { RulesList } from "@/components/sections/RulesList";
import { PrizesSection } from "@/components/sections/PrizesSection";
import { EventConfig } from "@/components/sections/EventConfig";

function SectionPrompt({ command }: { command: string }) {
  return (
    <p className="mb-4 font-[var(--font-data)] text-sm">
      <span className="text-signal-green">tbo@deaddrop</span>
      <span className="text-alert-red">:</span>
      <span className="text-signal-green">~</span>
      <span className="text-static-grey">$ {command}</span>
    </p>
  );
}

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Hero />

        <hr className="border-static-grey/10" />
        <section id="about" className="mx-auto max-w-6xl px-4 py-12">
          <SectionPrompt command="cat ./about.txt" />
          <div className="border-l-2 border-signal-green/20 pl-4 ml-1">
            <p className="text-static-grey font-[var(--font-data)] text-sm leading-relaxed">
              Something old is still transmitting. Dead Drop CTF puts you on the trail of a
              network nobody maintains anymore — dead protocols, half-erased broadcasts, and
              a scatter of clues nobody bothered to clean up. Seven domains, one signal, and
              about 10-12 hours to work out what&apos;s actually going on before the channel closes.
            </p>
          </div>
        </section>

        <hr className="border-static-grey/10" />
        <section id="details" className="mx-auto max-w-6xl px-4 py-12">
          <SectionPrompt command="ls -la ./challenges/" />
          <DomainsGrid />
          <div className="mt-6">
            <SectionPrompt command="cat /etc/ctf/rules.conf" />
          </div>
          <RulesList />
        </section>

        <hr className="border-static-grey/10" />
        <section id="schedule" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="mb-8 text-xl sm:text-3xl text-center font-[var(--font-display)] font-bold uppercase tracking-widest text-corruption-violet/80">Event Details</h2>
          <EventConfig />
        </section>

        <hr className="border-static-grey/10" />
        <section id="prizes" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="mb-8 text-xl sm:text-3xl text-center font-[var(--font-display)] font-bold uppercase tracking-widest text-corruption-violet/80">Prize Pool</h2>
          <PrizesSection />
        </section>
      </main>
      <Footer />
    </>
  );
}
