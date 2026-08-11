import { TerminalPanel } from "@/components/ui/TerminalPanel";

const PRIZES = [
  { place: "1ST", medal: "🥇", amount: "₹8,000" },
  { place: "2ND", medal: "🥈", amount: "₹5,000" },
  { place: "3RD", medal: "🥉", amount: "₹3,000" },
];

export function PrizesSection() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {PRIZES.map((p) => (
        <TerminalPanel key={p.place} active={p.place === "1ST"} className="text-center">
          <div className="text-4xl">{p.medal}</div>
          <p className="mt-2 font-[var(--font-display)] text-xs text-static-grey">{p.place}</p>
          <p className="mt-1 font-[var(--font-display)] text-2xl font-bold text-signal-white">
            {p.amount}
          </p>
        </TerminalPanel>
      ))}
    </div>
  );
}
