"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRegistrationStatus } from "@/lib/hooks/useRegistrationStatus";

const ALL_NAV_LINKS = [
  { href: "/", label: "./home" },
  { href: "/#about", label: "./about" },
  { href: "/#schedule", label: "./details" },
  { href: "/contact", label: "./contact" },
  { href: "/register", label: "./register" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { isClosed } = useRegistrationStatus();

  const links = ALL_NAV_LINKS.filter(
    (link) => !isClosed || link.href !== "/register"
  );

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
        <div className="absolute inset-x-0 top-full border-b border-static-grey/20 bg-[#1a1a1a] px-4 py-4">
          <nav className="flex flex-col gap-4 font-[var(--font-display)] text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={
                  link.href === "/register"
                    ? "border border-corruption-violet bg-corruption-violet px-4 py-2 text-void transition-colors hover:bg-transparent hover:text-corruption-violet"
                    : "text-static-grey hover:text-signal-white px-4"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
