import { NavBar } from "@/components/sections/NavBar";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/sections/Footer";
import { DomainsGrid } from "@/components/sections/DomainsGrid";
import { RulesList } from "@/components/sections/RulesList";
import { PrizesSection } from "@/components/sections/PrizesSection";
import { EventConfig } from "@/components/sections/EventConfig";

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Hero />

        <hr className="border-static-grey/10" />
        <section id="about" className="mx-auto max-w-6xl px-4 py-12 scroll-mt-16">
          <h2 className="mb-8 text-xl sm:text-3xl font-[var(--font-display)] font-bold uppercase tracking-widest text-corruption-violet/80">About</h2>
          <div className="border-l-2 border-border pl-4 ml-1">
            <p className="text-static-grey font-[var(--font-data)] text-sm leading-relaxed mb-4">
              Dead Drop CTF is a Capture The Flag event run by <span className="text-signal-green font-semibold">The Big O</span>, the coding and 
              cybersecurity club of <span className="text-signal-green font-semibold">Acharya Institute of Technology</span> as a part of its annual 
              tech fest <span className="text-signal-green font-semibold">Tech Habba 2026</span>.
            </p>
            <p className="text-static-grey font-[var(--font-data)] text-sm leading-relaxed mb-4">
              We invite student teams from across colleges to think, investigate, exploit, 
              and solve their way through challenges in web exploitation, cryptography, digital forensics, 
              reverse engineering, OSINT, steganography, and more. Participants will uncover fragments
              of a story buried across an unfamiliar digital world.
            </p>
            <p className="text-static-grey font-[var(--font-data)] text-sm leading-relaxed">
              Whether you're already deep into cybersecurity or just curious about what lies beneath 
              the surface, there's room (and flags) for all.
            </p>
          </div>
        </section>

        <hr className="border-static-grey/10" />
        <section id="details" className="mx-auto max-w-6xl px-4 py-12 scroll-mt-16">
          <h2 className="mb-8 text-xl sm:text-3xl text-center font-[var(--font-display)] font-bold uppercase tracking-widest text-corruption-violet/80">Domains</h2>
          <DomainsGrid />
          <div className="mt-12">
            <h2 className="text-xl font-[var(--font-display)] font-bold uppercase tracking-widest text-corruption-violet/80">#Rules</h2>
          </div>
          <RulesList />
        </section>

        <hr className="border-static-grey/10" />
        <section id="schedule" className="mx-auto max-w-6xl px-4 py-12 scroll-mt-24">
          <h2 className="mb-8 text-xl sm:text-3xl text-center font-[var(--font-display)] font-bold uppercase tracking-widest text-corruption-violet/80">Event Details</h2>
          <EventConfig />
        </section>

        <hr className="border-static-grey/10" />
        <section id="prizes" className="mx-auto max-w-6xl px-4 py-12 scroll-mt-24">
          <h2 className="mb-8 text-xl sm:text-3xl text-center font-[var(--font-display)] font-bold uppercase tracking-widest text-corruption-violet/80">Bounty</h2>
          <PrizesSection />
        </section>
      </main>
      <Footer />
    </>
  );
}
