import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface TerminalPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Active/important panels get the Signal Green glow border instead of
   * the default Static Grey hairline. Design doc §2: "structural" vs
   * "active/focused/important". */
  active?: boolean;
}

/**
 * The base bordered panel used across the site — domain cards, prize
 * cards, the dashboard status card, admin table rows. Sharp corners
 * (0px radius), hairline border, hover state shifts toward Signal Green.
 * Design doc §2 (shape/border tokens) and §4 (Details section panels).
 */
export function TerminalPanel({ active, className, children, ...props }: TerminalPanelProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-panel)] border p-6 transition-colors duration-150",
        "bg-void/60",
        active
          ? "border-signal-green shadow-[0_0_12px_-2px_var(--color-signal-green)]"
          : "border-static-grey/40 hover:border-signal-green",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
