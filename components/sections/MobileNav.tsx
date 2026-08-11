"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const ANCHOR_LINKS = [
  { href: "#about", label: "About" },
  { href: "#details", label: "Details" },
  { href: "#schedule", label: "Schedule" },
  { href: "#prizes", label: "Prizes" },
];

/**
 * Mobile-only nav — the desktop links in NavBar are `hidden md:flex`, so
 * without this the Register/Sponsor CTAs were completely unreachable
 * below the md breakpoint. Design Doc §10 non-functional requirement:
 * mobile-first, most students register from their phones.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="p-2 text-signal-white"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-static-grey/30 bg-void px-4 py-4">
          <nav className="flex flex-col gap-4 font-[var(--font-display)] text-sm">
            {ANCHOR_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-static-grey hover:text-signal-green"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/sponsor"
              onClick={() => setOpen(false)}
              className="text-static-grey hover:text-signal-green"
            >
              Sponsor
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="text-static-grey hover:text-signal-green"
            >
              Check Status
            </Link>
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="border border-signal-green px-4 py-2 text-center text-signal-green"
            >
              Register →
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
