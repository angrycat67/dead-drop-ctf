"use client";

import Link from "next/link";
import Image from "next/image";
import { MobileNav } from "@/components/sections/MobileNav";
import { useRegistrationStatus } from "@/lib/hooks/useRegistrationStatus";

const ALL_NAV_LINKS = [
  { href: "/", label: "./home" },
  { href: "/#about", label: "./about" },
  { href: "/#schedule", label: "./details" },
  { href: "/contact", label: "./contact" },
  { href: "/register", label: "./register" },
];

export function NavBar() {
  const { isClosed } = useRegistrationStatus();

  const links = ALL_NAV_LINKS.filter(
    (link) => !isClosed || link.href !== "/register"
  );

  return (
    <header className="sticky top-0 z-40 border-b border-static-grey/20 bg-[#1a1a1a]">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        {/* Left: Logo + terminal prompt */}
        <Link href="/" className="flex items-center py-1 gap-3">
          <Image
            src="/logos/tbo-logo.svg"
            alt="The Big O"
            width={44}
            height={44}
          />
          <span className="font-[var(--font-data)] text-sm text-signal-green">
            tbo@deaddrop<span className="text-alert-red">:</span>~$
          </span>
          <span className="inline-block h-4 w-2 animate-pulse bg-alert-red" />
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-6 font-[var(--font-display)] text-sm md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.href === "/register"
                  ? "border border-corruption-violet bg-corruption-violet px-4 py-2 text-void font-semibold transition-colors hover:bg-transparent hover:text-corruption-violet"
                  : "text-static-grey transition-colors hover:text-signal-white"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
