"use client";

import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { EVENT_CONFIG } from "@/lib/config/event";
import { useRegistrationStatus } from "@/lib/hooks/useRegistrationStatus";

export function EventConfig() {
  const { isClosed } = useRegistrationStatus();

  const rows = [
    { label: "format", value: EVENT_CONFIG.format },
    {
      label: "date",
      value: EVENT_CONFIG.date.isTBA ? "TBA" : EVENT_CONFIG.date.displayText,
    },
    {
      label: "reg_deadline",
      value: EVENT_CONFIG.registration?.deadlineText ?? "19 November 2026, 00:00 IST",
      color: "text-red-500 font-semibold",
    },
    {
      label: "runtime",
      value: EVENT_CONFIG.runtime.isTBA ? "TBA" : EVENT_CONFIG.runtime.displayText,
    },
    {
      label: "duration",
      value: EVENT_CONFIG.runtime.durationText,
    },
    { label: "venue", value: EVENT_CONFIG.venue.fullLocation },
    { label: "team_size", value: EVENT_CONFIG.teamSize },
    { label: "registration_fee", value: EVENT_CONFIG.registration_fee },
    { label: "access", value: EVENT_CONFIG.access },
    {
      label: "status",
      value: isClosed ? "registration_closed_" : EVENT_CONFIG.status,
      color: isClosed
        ? "text-red-500 font-semibold"
        : "text-corruption-violet/80 font-semibold",
    },
  ];

  return (
    <TerminalWindow title="$ cat ./schedule.txt" maxWidth="2xl">
      <div className="space-y-4 font-[var(--font-data)]">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline gap-3">
            <span className="shrink-0 text-static-grey/80">{row.label}</span>
            <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
            <span
              className={`shrink-0 text-right text-xs sm:text-sm ${
                row.color ?? "text-signal-white"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </TerminalWindow>
  );
}
