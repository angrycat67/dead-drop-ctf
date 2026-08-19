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
    <div className="mt-8 font-[var(--font-data)] text-sm">
      <p className="mb-3 text-xs text-corruption-violet">
        # DRAFT — review before publishing
      </p>
      <div className="space-y-1">
        {DRAFT_RULES.map((rule, i) => (
          <div key={rule} className="flex items-baseline gap-0">
            <span className="text-static-grey/40 text-xs w-6 text-right shrink-0 select-none">
              {String(i + 1).padStart(2, " ")}
            </span>
            <span className="text-signal-green/40 mx-1 select-none">│</span>
            <span className="text-static-grey">{rule}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
