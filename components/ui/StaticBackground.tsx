"use client";

import { Noise } from "@/components/ui/Noise";

/**
 * Full-bleed animated noise background for restricted-state screens
 * (404, admin gate, dashboard lookup) — Design Doc §6.
 * "heavy" = admin gate (more opaque), default = lighter for other pages.
 * Uses canvas-based grain animation via the Noise component.
 */
export function StaticBackground({ heavy = false }: { heavy?: boolean }) {
  return (
    <Noise
      patternSize={250}
      patternScaleX={1}
      patternScaleY={1}
      patternRefreshInterval={2}
      patternAlpha={heavy ? 25 : 15}
    />
  );
}
