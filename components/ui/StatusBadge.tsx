import { cn } from "@/lib/cn";

type Status = "PENDING_VERIFICATION" | "CONFIRMED" | "REJECTED";

const STATUS_CONFIG: Record<Status, { label: string; dot: string; text: string }> = {
  // Green = stable signal, Violet = restricted/interference, Grey = waiting.
  // This mapping is deliberate — see design doc §2 semantic color rule.
  CONFIRMED: { label: "CONFIRMED", dot: "bg-signal-green", text: "text-signal-green" },
  REJECTED: { label: "REJECTED", dot: "bg-corruption-violet", text: "text-corruption-violet" },
  PENDING_VERIFICATION: {
    label: "PENDING VERIFICATION",
    dot: "bg-static-grey",
    text: "text-static-grey",
  },
};

export function StatusBadge({ status }: { status: Status }) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-current/30 px-3 py-1 font-[var(--font-data)] text-sm",
        config.text,
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", config.dot)} aria-hidden="true" />
      {config.label}
    </span>
  );
}
