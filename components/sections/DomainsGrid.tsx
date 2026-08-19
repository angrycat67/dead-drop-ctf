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

interface DomainItem {
  name: string;
  icon: LucideIcon;
  blurb: string;
}

const DOMAINS: DomainItem[] = [
  {
    name: "Web Exploitation",
    icon: Code2,
    blurb: "Break the apps, not just read them.",
  },
  {
    name: "Steganography",
    icon: EyeOff,
    blurb: "Something's hidden in plain sight.",
  },
  {
    name: "Digital Forensics",
    icon: Fingerprint,
    blurb: "Reconstruct what happened from the wreckage.",
  },
  {
    name: "Reverse Engineering",
    icon: Cpu,
    blurb: "Take it apart to understand it.",
  },
  {
    name: "OSINT",
    icon: Crosshair,
    blurb: "The trail is public — if you know where to look.",
  },
  {
    name: "Cryptography",
    icon: Lock,
    blurb: "Break, don't just decode.",
  },
  {
    name: "Misc",
    icon: Puzzle,
    blurb: "Doesn't fit a box. Neither should you.",
  },
];

export function DomainsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {DOMAINS.map(({ name, icon: Icon, blurb }) => (
        <div
          key={name}
          className="group relative flex flex-col justify-between border border-signal-green/30 bg-[#020502]/70 p-6 transition-all duration-200 hover:border-signal-green hover:bg-[#020a02]/90"
        >
          <div>
            <div className="mb-4 text-signal-green">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="font-[var(--font-data)] text-sm font-bold tracking-wide text-signal-green">
              {name}
            </h3>
            <p className="mt-3 font-[var(--font-data)] text-xs leading-relaxed text-signal-green/70 group-hover:text-signal-green/90 transition-colors">
              {blurb}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
