import {
  Code2,
  EyeOff,
  Fingerprint,
  Cpu,
  Crosshair,
  Lock,
  Puzzle,
  type LucideIcon,
} from "lucide-react";
import { TerminalPanel } from "@/components/ui/TerminalPanel";

// One consistent icon family (Lucide) per Design Doc §9 — don't mix icon sets.
const DOMAINS: { name: string; icon: LucideIcon; blurb: string }[] = [
  { name: "Web Exploitation", icon: Code2, blurb: "Break the apps, not just read them." },
  { name: "Steganography", icon: EyeOff, blurb: "Something's hidden in plain sight." },
  { name: "Digital Forensics", icon: Fingerprint, blurb: "Reconstruct what happened from the wreckage." },
  { name: "Reverse Engineering", icon: Cpu, blurb: "Take it apart to understand it." },
  { name: "OSINT", icon: Crosshair, blurb: "The trail is public — if you know where to look." },
  { name: "Cryptography", icon: Lock, blurb: "Break, don't just decode." },
  { name: "Misc", icon: Puzzle, blurb: "Doesn't fit a box. Neither should you." },
];

export function DomainsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {DOMAINS.map(({ name, icon: Icon, blurb }) => (
        <TerminalPanel key={name} className="flex flex-col gap-3">
          <Icon className="text-signal-green" size={22} aria-hidden="true" />
          <h3 className="font-[var(--font-display)] text-sm font-bold text-signal-white">
            {name}
          </h3>
          <p className="text-xs text-static-grey">{blurb}</p>
        </TerminalPanel>
      ))}
    </div>
  );
}
