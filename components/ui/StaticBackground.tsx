import { cn } from "@/lib/cn";

/**
 * Full-bleed CSS-only static/noise background for the two restricted-state
 * screens (404, admin gate) — Design Doc §6. "heavy" = admin gate,
 * default = 404 (one notch lighter), per §7.2's "same family, one notch
 * lighter" instruction. CSS-only, no image asset to maintain (§9).
 */
export function StaticBackground({ heavy = false }: { heavy?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10", heavy ? "opacity-20" : "opacity-10")}
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, var(--color-static-grey) 0px, var(--color-static-grey) 1px, transparent 1px, transparent 3px)," +
          "repeating-linear-gradient(90deg, var(--color-static-grey) 0px, transparent 1px, transparent 2px)",
      }}
    />
  );
}
