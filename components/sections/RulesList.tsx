// Placeholder copy — standard CTF rules as a starting point, NOT finalized
// event policy. Review and edit before this goes live; nothing here was
// specified by the organizer, it's just a reasonable draft to react to.
const DRAFT_RULES = [
  "Be on campus before 10:00 AM. No late entries allowed.",
  "CTF duration is of 6 hours which is excluding the opening and closing ceremony",
  "Make sure to bring your college ID cards, identity verification is mandatory for all participants.",
  "Bring your own laptop and charger. Food and refreshments will be provided.",
  "Do not attack other teams or the CTF infrastructure. Only attack the challenges provided.",
  "Do not share flags outside your team, in public channels, or on write-ups until the event ends.",
  "Be respectful - any kind of harassment to other teams or organizers will get you disqualified.",
  "Organizer decisions on scoring disputes are final.",
];

export function RulesList() {
  return (
    <div className="mt-8 font-[var(--font-data)] text-sm">
      <div className="space-y-4">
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
