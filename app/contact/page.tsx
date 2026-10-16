import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";
import { CONTACT_CONFIG } from "@/lib/config/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct communication channels for Dead Drop CTF event leadership, organizers, and campus venue coordinates.",
};

export default function ContactPage() {
  const { head, coHead, venue, community } = CONTACT_CONFIG;

  return (
    <>
      <NavBar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12 space-y-8">
          {/* Terminal Header Section */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 border border-signal-green/30 bg-signal-green/10 px-3 py-1 font-[var(--font-data)] text-xs text-signal-green">
              <span>$ ./contact --info</span>
            </div>
            <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold uppercase tracking-wider text-signal-white">
              CONTACT &amp; COORDINATORS
            </h1>
            <p className="font-[var(--font-data)] text-xs sm:text-sm text-static-grey max-w-md mx-auto">
              Direct communication channels for event queries, logistics, and campus navigation.
            </p>
          </div>

          {/* Main Side-by-Side Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Head and Co-Head on the side */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 border-b border-static-grey/20 pb-2">
                <span className="text-alert-red font-[var(--font-data)] font-bold text-sm">&gt;</span>
                <h2 className="font-[var(--font-display)] text-base sm:text-lg font-bold uppercase tracking-wider text-signal-white">
                  Coordinators
                </h2>
              </div>

              <div className="space-y-4">
                {/* Event Head Card */}
                <div className="border border-static-grey/30 bg-[#0a0a0a] p-5 space-y-4 transition-colors hover:border-signal-green/60">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 border border-signal-green/40 bg-signal-green/10 px-2.5 py-0.5 font-[var(--font-data)] text-[10px] font-semibold tracking-wider text-signal-green">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal-green animate-pulse" />
                      {head.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold text-signal-white">
                      {head.name}
                    </h3>
                    <p className="font-[var(--font-data)] text-xs text-signal-green/90 mt-0.5">
                      {head.role}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-static-grey/20 font-[var(--font-data)] text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-static-grey">
                        <Phone size={14} className="text-signal-green shrink-0" />
                        <span>phone_line:</span>
                      </div>
                      <a
                        href={head.phoneHref}
                        className="font-bold text-signal-white transition-colors hover:text-signal-green hover:underline flex items-center gap-1"
                      >
                        {head.phone}
                        <span className="text-[10px] text-signal-green">[CALL]</span>
                      </a>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-static-grey">
                        <Mail size={14} className="text-signal-green shrink-0" />
                        <span>email:</span>
                      </div>
                      <a
                        href={head.emailHref}
                        className="text-static-grey break-all transition-colors hover:text-signal-white hover:underline"
                      >
                        {head.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Co-Head Card - Same color theme and styling */}
                <div className="border border-static-grey/30 bg-[#0a0a0a] p-5 space-y-4 transition-colors hover:border-signal-green/60">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 border border-signal-green/40 bg-signal-green/10 px-2.5 py-0.5 font-[var(--font-data)] text-[10px] font-semibold tracking-wider text-signal-green">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal-green animate-pulse" />
                      {coHead.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold text-signal-white">
                      {coHead.name}
                    </h3>
                    <p className="font-[var(--font-data)] text-xs text-signal-green/90 mt-0.5">
                      {coHead.role}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-static-grey/20 font-[var(--font-data)] text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-static-grey">
                        <Phone size={14} className="text-signal-green shrink-0" />
                        <span>phone_line:</span>
                      </div>
                      <a
                        href={coHead.phoneHref}
                        className="font-bold text-signal-white transition-colors hover:text-signal-green hover:underline flex items-center gap-1"
                      >
                        {coHead.phone}
                        <span className="text-[10px] text-signal-green">[CALL]</span>
                      </a>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-static-grey">
                        <Mail size={14} className="text-signal-green shrink-0" />
                        <span>email:</span>
                      </div>
                      <a
                        href={coHead.emailHref}
                        className="text-static-grey break-all transition-colors hover:text-signal-white hover:underline"
                      >
                        {coHead.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Venue and Map */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between border-b border-static-grey/20 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-alert-red font-[var(--font-data)] font-bold text-sm">&gt;</span>
                  <h2 className="font-[var(--font-display)] text-base sm:text-lg font-bold uppercase tracking-wider text-signal-white">
                    Venue &amp; Location
                  </h2>
                </div>
              </div>

              <div className="border border-static-grey/30 bg-[#0a0a0a] p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-alert-red font-[var(--font-data)] text-xs font-semibold">
                      <MapPin size={15} />
                      <span>CAMPUS_COORDINATES</span>
                    </div>
                    <h3 className="font-[var(--font-display)] text-base sm:text-lg font-bold text-signal-white">
                      {venue.title}
                    </h3>
                    <p className="font-[var(--font-data)] text-xs text-static-grey">
                      {venue.campus}, {venue.locality}
                    </p>
                  </div>

                  <a
                    href={venue.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 self-start sm:self-center border border-signal-white/30 bg-static-grey/10 px-3.5 py-2 font-[var(--font-display)] text-xs font-semibold text-signal-white transition-colors hover:border-signal-green hover:bg-signal-green hover:text-void shrink-0"
                  >
                    <span>OPEN GOOGLE MAPS</span>
                    <ExternalLink size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Embedded Google Map */}
                <div className="overflow-hidden border border-static-grey/20 bg-black">
                  <iframe
                    src={venue.embedMapSrc}
                    width="100%"
                    height="270"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Acharya Institute of Technology Location Map"
                    className="w-full h-[240px] sm:h-[270px] block"
                  />
                </div>

                {/* Host and Instagram links */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-static-grey/15 font-[var(--font-data)] text-[11px] text-static-grey">
                  <div>
                    Host Club: <span className="text-signal-white">{community.club}</span>
                  </div>
                  <div>
                    Instagram:{" "}
                    <a
                      href={community.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-corruption-violet hover:underline inline-flex items-center gap-1"
                    >
                      {community.instagramHandle}
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Navigation Footer Row */}
          <div className="border-t border-static-grey/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-[var(--font-data)] text-xs text-static-grey">
            <div className="flex items-center gap-4">
              <Link href="/" className="hover:text-signal-white transition-colors">
                &lt; ./home
              </Link>
              <span>·</span>
              <Link href="/register" className="text-signal-green hover:underline">
                ./register_team &gt;
              </Link>
            </div>
            <p className="text-static-grey/50 text-[11px]">
              Need help? Reach out directly via phone or email above.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
