/**
 * Thin static/noise divider between landing-page sections, replacing a
 * plain <hr>. CSS-only noise (no image asset to fetch/maintain) — design
 * doc §3 and §9 both flag CSS-only as the lighter option.
 */
export function StaticDivider() {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className="h-10 w-full opacity-30"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, var(--color-static-grey) 0px, var(--color-static-grey) 1px, transparent 1px, transparent 3px)",
        maskImage: "linear-gradient(to bottom, transparent, black 40%, black 60%, transparent)",
      }}
    />
  );
}
