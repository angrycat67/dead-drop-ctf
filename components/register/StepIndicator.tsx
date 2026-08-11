import { cn } from "@/lib/cn";

const STEPS = ["Team", "Members", "Payment", "Done"];

export function StepIndicator({ current }: { current: number }) {
  return (
    <div
      className="flex items-center gap-2 font-[var(--font-data)] text-xs text-static-grey"
      aria-label={`Step ${current + 1} of ${STEPS.length}: ${STEPS[current]}`}
    >
      {STEPS.map((label, i) => (
        <span key={label} className="flex items-center gap-2">
          <span
            className={cn(
              "border px-2 py-1",
              i === current
                ? "border-signal-green text-signal-green"
                : i < current
                  ? "border-static-grey text-static-grey"
                  : "border-static-grey/30 text-static-grey/50",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          {i < STEPS.length - 1 && <span aria-hidden="true">→</span>}
        </span>
      ))}
    </div>
  );
}
