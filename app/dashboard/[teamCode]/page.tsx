import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Member } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TerminalPanel } from "@/components/ui/TerminalPanel";

// Private per-team page — deliberately generic title (not the team name)
// and noindex, since the access code in the URL is a bearer credential,
// not something that should end up in search results or link previews.
export const metadata: Metadata = {
  title: "Team Status — Dead Drop CTF",
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ teamCode: string }>;
}

// Design Doc §5: single calm panel, no nav clutter — this page exists for
// one reason (check status), so it shouldn't offer ten other things to click.
export default async function DashboardPage({ params }: PageProps) {
  const { teamCode } = await params;

  // Try to find the team with case-insensitive matching
  const team = await prisma.team.findFirst({
    where: {
      OR: [
        { accessCode: teamCode },
        { accessCode: teamCode.toUpperCase() },
      ]
    },
    include: { members: true },
  });

  // Wrong/guessed code gets the same themed 404 as any other dead link —
  // doesn't leak whether a code almost-matched something real.
  if (!team) {
    notFound();
  }

  const captain = team.members.find((m: Member) => m.isCaptain);
  const otherMembers = team.members.filter((m: Member) => !m.isCaptain);

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <p className="font-[var(--font-display)] text-sm text-signal-green">DEAD DROP CTF — STATUS</p>

      <TerminalPanel active className="mt-6">
        <h1 className="font-[var(--font-display)] text-2xl font-bold text-signal-white">
          {team.name}
        </h1>
        <div className="mt-3">
          <StatusBadge status={team.status} />
        </div>
        {team.status === "REJECTED" && team.rejectionReason && (
          <p className="mt-3 text-sm text-corruption-violet">Reason: {team.rejectionReason}</p>
        )}

        <div className="mt-6 space-y-2 font-[var(--font-data)] text-sm">
          {captain && (
            <p className="text-static-grey">
              Captain: <span className="text-signal-white">{captain.name}</span> ({captain.college})
            </p>
          )}
          {otherMembers.map((m) => (
            <p key={m.id} className="text-static-grey">
              Member: <span className="text-signal-white">{m.name}</span> ({m.college})
            </p>
          ))}
        </div>

        {team.paymentScreenshotUrl && (
          <div className="mt-6">
            <p className="mb-2 font-[var(--font-data)] text-xs text-static-grey">
              Payment proof submitted:
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={team.paymentScreenshotUrl}
              alt="Payment screenshot"
              className="max-h-48 border border-static-grey/40"
            />
          </div>
        )}

        <p className="mt-6 text-xs text-static-grey">
          Dead Drop CTF · 2 Nov 2026 · Acharya campus. Lost this link? Contact the organizer
          directly to have it looked up.
        </p>
      </TerminalPanel>
    </div>
  );
}
