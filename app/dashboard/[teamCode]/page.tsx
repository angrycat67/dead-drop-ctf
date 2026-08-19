import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Member } from "@prisma/client";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { EVENT_CONFIG } from "@/lib/config/event";

export const metadata: Metadata = {
  title: "Team Status — Dead Drop CTF",
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ teamCode: string }>;
}

export default async function DashboardPage({ params }: PageProps) {
  const { teamCode } = await params;

  const team = await prisma.team.findFirst({
    where: {
      OR: [
        { accessCode: teamCode },
        { accessCode: teamCode.toUpperCase() },
      ],
    },
    include: { members: true },
  });

  if (!team) {
    notFound();
  }

  const captain = team.members.find((m: Member) => m.isCaptain);
  const otherMembers = team.members.filter((m: Member) => !m.isCaptain);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:py-16">
      <TerminalWindow title={`$ ./status --code ${team.accessCode}`} maxWidth="4xl">
        <div className="space-y-6">
          {/* Header row */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-static-grey/20 pb-4">
            <div>
              <h1 className="font-[var(--font-display)] text-2xl font-bold text-signal-white">
                {team.name}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-[var(--font-data)] text-xs text-static-grey/60">status:</span>
              <StatusBadge status={team.status} />
            </div>
          </div>

          {/* Confirmed / Accepted Announcement Box */}
          {team.status === "CONFIRMED" && (
            <div className="border border-signal-green/40 bg-signal-green/5 p-5 space-y-3 font-[var(--font-data)]">
              <div className="flex items-center gap-2">
                <p className="font-bold text-signal-green text-sm uppercase tracking-wide">
                  Congratulations! Your registration is approved &amp; confirmed.
                </p>
              </div>
              <p className="text-xs text-static-grey leading-relaxed">
                You are officially locked in for Dead Drop CTF. Please report to the venue on the scheduled date with valid college ID cards.
              </p>

              <div className="border-t border-signal-green/20 pt-3 space-y-2 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="text-static-grey/80 shrink-0">venue:</span>
                  <a
                    href={EVENT_CONFIG.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-signal-white hover:text-signal-green hover:underline transition-colors"
                  >
                    {EVENT_CONFIG.venue.fullLocation} ↗
                  </a>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="text-static-grey/80 shrink-0">date:</span>
                  <span className="text-signal-white">
                    {EVENT_CONFIG.date.isTBA ? "TBA (To Be Announced)" : EVENT_CONFIG.date.displayText}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="text-static-grey/80 shrink-0">reporting_time:</span>
                  <span className="text-signal-white">
                    {EVENT_CONFIG.runtime.isTBA ? "TBA (To Be Announced)" : EVENT_CONFIG.runtime.displayText}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Rejection alert if applicable */}
          {team.status === "REJECTED" && team.rejectionReason && (
            <div className="border border-corruption-violet/50 bg-corruption-violet/5 p-4">
              <p className="font-[var(--font-data)] text-xs font-bold text-corruption-violet">
                &gt; REJECTION REASON:
              </p>
              <p className="mt-1 font-[var(--font-data)] text-sm text-signal-white">
                {team.rejectionReason}
              </p>
            </div>
          )}

          {/* Team Details Grid */}
          <div className="space-y-4 font-[var(--font-data)] text-sm">
            <div className="flex items-baseline gap-3">
              <span className="shrink-0 text-static-grey/80">access_code</span>
              <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
              <span className="shrink-0 font-bold text-signal-green">{team.accessCode}</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="shrink-0 text-static-grey/80">registered_at</span>
              <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
              <span className="shrink-0 text-signal-white">
                {new Date(team.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>

            {captain && (
              <div className="flex items-baseline gap-3">
                <span className="shrink-0 text-static-grey/80">captain</span>
                <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
                <span className="shrink-0 text-signal-white">
                  {captain.name} <span className="text-static-grey/60">({captain.college})</span>
                </span>
              </div>
            )}

            {otherMembers.map((m, i) => (
              <div key={m.id} className="flex items-baseline gap-3">
                <span className="shrink-0 text-static-grey/80">member_0{i + 2}</span>
                <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
                <span className="shrink-0 text-signal-white">
                  {m.name} <span className="text-static-grey/60">({m.college})</span>
                </span>
              </div>
            ))}
          </div>

          {/* Payment Proof */}
          {team.paymentScreenshotUrl && (
            <div className="border-t border-static-grey/20 pt-5">
              <p className="mb-3 font-[var(--font-data)] text-xs text-static-grey/80">
                payment_screenshot_submitted
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="inline-block border border-static-grey/30 bg-[#050505] p-2">
                <img
                  src={team.paymentScreenshotUrl}
                  alt="Payment proof screenshot"
                  className="max-h-56 max-w-xs object-contain border border-static-grey/20"
                />
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex flex-wrap items-center justify-between border-t border-static-grey/20 pt-5 gap-3">
            <Link
              href="/dashboard"
              className="border border-static-grey/40 px-4 py-2 font-[var(--font-display)] text-xs text-static-grey hover:text-signal-white transition-colors"
            >
              ← Back
            </Link>
          </div>
        </div>
      </TerminalWindow>
    </div>
  );
}
