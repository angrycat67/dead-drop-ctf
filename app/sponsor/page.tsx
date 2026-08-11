import type { Metadata } from "next";
import { SponsorForm } from "@/components/sponsor/SponsorForm";

export const metadata: Metadata = {
  title: "Sponsor — Dead Drop CTF",
  description: "Support Dead Drop CTF, an intercollege CTF hosted by The Big O at Acharya campus.",
};

export default function SponsorPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <p className="font-[var(--font-display)] text-sm text-signal-green">
        &gt; SPONSOR THE SIGNAL
      </p>
      <h1 className="mt-2 font-[var(--font-display)] text-3xl font-bold text-signal-white">
        Sponsor Dead Drop CTF
      </h1>
      <p className="mt-4 text-static-grey">
        Dead Drop CTF is an intercollege, jeopardy-style CTF hosted by The Big O at Acharya
        campus on 2 November 2026 — up to ~80 students across 7 challenge domains, over
        10-12 hours.
      </p>
      <p className="mt-3 text-static-grey">
        {/* TODO: PRD open question — sponsorship tiers/perks aren't defined yet.
            Fill this in once you've decided what a sponsor actually gets. */}
        Interested in supporting the event? Reach out below or contact us directly.
      </p>

      <div className="mt-10">
        <SponsorForm />
      </div>

      <div className="mt-10 border-t border-static-grey/30 pt-6">
        <p className="font-[var(--font-data)] text-xs text-static-grey">
          {/* TODO: fill in real contact — Instagram/WhatsApp/email, whatever The Big O uses */}
          Prefer a direct line? Contact: TBD
        </p>
      </div>
    </div>
  );
}
