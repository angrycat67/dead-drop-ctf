import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "home" },
  { href: "/#about", label: "about" },
  { href: "/contact", label: "contact" },
  { href: "/register", label: "register" },
];

/* Inline Instagram SVG since lucide-react doesn't include brand icons */
function InstagramIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-static-grey/10 bg-[#111111]">
      {/* Main footer content */}
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {/* Left column — Logos side by side */}
          <div className="flex items-center gap-8">
            {/* Acharya logo first */}
            <Image
              src="/logos/acharya-logo.png"
              alt="Acharya Institutes"
              width={60}
              height={60}
              style={{ filter: "invert(1)", objectFit: "contain" }}
            />
            {/* TBO logo */}
            <Image
              src="/logos/tbo-logo.svg"
              alt="The Big O"
              width={75}
              height={75}
              style={{ objectFit: "contain" }}
            />
          </div>

          {/* Middle column — Navigate */}
          <div>
            <h3 className="mb-4 font-[var(--font-display)] text-sm font-bold uppercase tracking-widest text-signal-white">
              Navigate
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 font-[var(--font-data)] text-sm text-static-grey transition-colors hover:text-signal-white"
                  >
                    <span className="text-alert-red">&gt;</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column — Contact */}
          <div>
            <h3 className="mb-4 font-[var(--font-display)] text-sm font-bold uppercase tracking-widest text-signal-white">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <div className="flex items-start gap-2 font-[var(--font-data)] text-sm text-static-grey transition-colors hover:text-signal-white">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0 text-alert-red" />
                  <a href="https://maps.app.goo.gl/mu3h1kMui8tMU4iW6" target="_blank" rel="noopener noreferrer">Acharya Institute of Technology, Bangalore</a>
                </div>
              </li>
              <li>
                <a
                  href="mailto:abhayr.24.becs@acharya.ac.in"
                  className="flex items-center gap-2 font-[var(--font-data)] text-sm text-static-grey transition-colors hover:text-signal-white"
                >
                  <Mail size={16} className="text-alert-red" />
                  abhayr.24.becs@acharya.ac.in
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/thebigo_ait/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-[var(--font-data)] text-sm text-static-grey transition-colors hover:text-signal-white"
                >
                  <InstagramIcon size={16} className="text-alert-red" />
                  instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-static-grey/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 sm:flex-row">
          <p className="font-[var(--font-data)] text-xs text-static-grey/60">
            © 2026 Dead Drop CTF · The Big O, Acharya Institute of Technology
          </p>
          <a
            href="mailto:abhayr.24.becs@acharya.ac.in" target="_blank"
            className="font-[var(--font-data)] text-xs text-corruption-violet/90 border-b border-dotted transition-colors hover:text-corruption-violet"
          >
            Sponsor DeadDrop CTF
          </a>
        </div>
      </div>
    </footer>
  );
}
