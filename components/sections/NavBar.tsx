import Link from "next/link";
import { MobileNav } from "@/components/sections/MobileNav";

const ANCHOR_LINKS = [
  { href: "#about", label: "About" },
  { href: "#details", label: "Details" },
  { href: "#schedule", label: "Schedule" },
  { href: "#prizes", label: "Prizes" },
];

/**
 * College logo is visually larger/more prominent than the club logo per
 * the PRD's branding note (The Big O isn't widely known outside campus).
 * Logo image files aren't wired up yet — see the `TODO` marks below;
 * drop the actual asset paths in once they're exported for a dark bg.
 */
export function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-static-grey/30 bg-void/90 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          {/* TODO: swap for <Image src="/logos/tbo-logo.png" .../> once exported for dark bg */}
          <span className="font-[var(--font-data)] text-xs text-static-grey">THE BIG O</span>
          {/* TODO: swap for <Image src="/logos/acharya-logo.png" .../> — larger, more prominent */}
          <span className="font-[var(--font-display)] text-sm font-bold text-signal-white">
            ACHARYA
          </span>
        </div>

        <nav className="hidden items-center gap-6 font-[var(--font-display)] text-sm md:flex">
          {ANCHOR_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-static-grey hover:text-signal-green">
              {link.label}
            </a>
          ))}
          <Link href="/sponsor" className="text-static-grey hover:text-signal-green">
            Sponsor
          </Link>
          <Link href="/dashboard" className="text-static-grey hover:text-signal-green">
            Check Status
          </Link>
          <Link
            href="/register"
            className="border border-signal-green px-4 py-2 text-signal-green hover:bg-signal-green hover:text-void"
          >
            Register →
          </Link>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
