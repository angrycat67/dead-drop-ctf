// Placeholder copy — standard CTF rules as a starting point, NOT finalized
// event policy. Review and edit before this goes live; nothing here was
// specified by the organizer, it's just a reasonable draft to react to.
const DRAFT_RULES = [
  "One account/team per person — no playing on two teams.",
  "Don't attack the CTF infrastructure itself, only the challenges.",
  "Don't share flags outside your team, in public channels, or on write-ups until the event ends.",
  "Be respectful — harassment of other teams or organizers gets you disqualified.",
  "Organizer decisions on scoring disputes are final.",
];

export function RulesList() {
  return (
    <div className="mt-8">
      <p className="mb-3 font-[var(--font-display)] text-xs text-corruption-violet">
        DRAFT — review before publishing
      </p>
      <ul className="space-y-2">
        {DRAFT_RULES.map((rule) => (
          <li key={rule} className="flex gap-3 text-sm text-static-grey">
            <span className="text-signal-green" aria-hidden="true">
              ›
            </span>
            {rule}
          </li>
        ))}
      </ul>
    </div>
  );
}
