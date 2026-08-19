"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ScreenshotLightbox } from "@/components/admin/ScreenshotLightbox";
import { MemberEditor } from "@/components/admin/MemberEditor";
import { confirmTeam, rejectTeam, editTeamName } from "@/app/admin/actions";

interface Member {
  id: string;
  name: string;
  college: string;
  collegeEmail: string;
  phone: string | null;
  isCaptain: boolean;
}

interface Team {
  id: string;
  name: string;
  accessCode: string;
  status: "PENDING_VERIFICATION" | "CONFIRMED" | "REJECTED";
  paymentScreenshotUrl: string | null;
  rejectionReason: string | null;
  createdAt: string;
  members: Member[];
}

type StatusFilter = "ALL" | "PENDING_VERIFICATION" | "CONFIRMED" | "REJECTED";

const FILTERS: StatusFilter[] = ["ALL", "PENDING_VERIFICATION", "CONFIRMED", "REJECTED"];
const FILTER_LABELS: Record<StatusFilter, string> = {
  ALL: "--all",
  PENDING_VERIFICATION: "--pending",
  CONFIRMED: "--confirmed",
  REJECTED: "--rejected",
};

export function AdminDashboard({
  teams,
  counts,
  currentStatus,
  currentPage,
  totalPages,
}: {
  teams: Team[];
  counts: Record<StatusFilter, number>;
  currentStatus: StatusFilter;
  currentPage: number;
  totalPages: number;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filterHref = (status: StatusFilter) =>
    status === "ALL" ? "/admin" : `/admin?status=${status}`;
  const pageHref = (page: number) =>
    currentStatus === "ALL" ? `/admin?page=${page}` : `/admin?status=${currentStatus}&page=${page}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="font-[var(--font-data)] text-xs text-static-grey/60 mr-1">
          filter:
        </span>
        {FILTERS.map((f) => (
          <Link
            key={f}
            href={filterHref(f)}
            className={`border px-3 py-1 font-[var(--font-data)] text-xs transition-colors ${
              currentStatus === f
                ? "border-signal-green bg-signal-green/10 text-signal-green"
                : "border-static-grey/30 text-static-grey hover:border-signal-green/60 hover:text-signal-white"
            }`}
          >
            {FILTER_LABELS[f]} ({counts[f]})
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto border border-static-grey/30 bg-[#050505]">
        <table className="w-full text-left font-[var(--font-data)] text-xs">
          <thead>
            <tr className="border-b border-static-grey/30 bg-[#111111] text-static-grey">
              <th className="px-3 py-2.5">TEAM_NAME</th>
              <th className="px-3 py-2.5">ACCESS_CODE</th>
              <th className="px-3 py-2.5">MEMBERS</th>
              <th className="px-3 py-2.5">STATUS</th>
              <th className="px-3 py-2.5">SUBMITTED</th>
              <th className="px-3 py-2.5 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-static-grey/15">
            {teams.map((team) => (
              <TeamRow
                key={team.id}
                team={team}
                expanded={expandedId === team.id}
                onToggle={() => setExpandedId(expandedId === team.id ? null : team.id)}
              />
            ))}
            {teams.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-static-grey/60">
                  # No team records matching current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-static-grey/20 pt-4 font-[var(--font-data)] text-xs">
          <div className="flex items-center gap-3">
            {currentPage > 1 ? (
              <Link href={pageHref(currentPage - 1)} className="text-signal-green hover:underline">
                ← ./prev_page
              </Link>
            ) : (
              <span className="text-static-grey/30">← ./prev_page</span>
            )}
            <span className="text-static-grey">
              [ PAGE {currentPage} / {totalPages} ]
            </span>
            {currentPage < totalPages ? (
              <Link href={pageHref(currentPage + 1)} className="text-signal-green hover:underline">
                ./next_page →
              </Link>
            ) : (
              <span className="text-static-grey/30">./next_page →</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function TeamRow({
  team,
  expanded,
  onToggle,
}: {
  team: Team;
  expanded: boolean;
  onToggle: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [nameEdit, setNameEdit] = useState(team.name);
  const [actionError, setActionError] = useState<string | null>(null);

  const handleConfirm = () => {
    setActionError(null);
    startTransition(async () => {
      const result = await confirmTeam(team.id);
      if (!result.ok) setActionError(result.error ?? "Failed");
    });
  };

  const handleReject = () => {
    setActionError(null);
    startTransition(async () => {
      const result = await rejectTeam(team.id, rejectReason);
      if (!result.ok) setActionError(result.error ?? "Failed");
      else setShowRejectInput(false);
    });
  };

  const handleRename = () => {
    setActionError(null);
    startTransition(async () => {
      const result = await editTeamName(team.id, nameEdit);
      if (!result.ok) setActionError(result.error ?? "Failed");
    });
  };

  return (
    <>
      <tr className="hover:bg-signal-white/[0.02] transition-colors">
        <td className="px-3 py-3 font-bold text-signal-white">{team.name}</td>
        <td className="px-3 py-3 text-signal-green">{team.accessCode}</td>
        <td className="px-3 py-3 text-static-grey">{team.members.length} members</td>
        <td className="px-3 py-3">
          <StatusBadge status={team.status} />
        </td>
        <td className="px-3 py-3 text-static-grey/80">
          {new Date(team.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </td>
        <td className="px-3 py-3 text-right">
          <button
            onClick={onToggle}
            className="border border-static-grey/30 px-2.5 py-1 text-xs text-signal-green hover:border-signal-green hover:bg-signal-green/10 transition-colors"
          >
            {expanded ? "[-] CLOSE" : "[+] EXPAND"}
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-[#080808] border-b border-static-grey/25">
          <td colSpan={6} className="px-4 py-5">
            <div className="grid gap-6 md:grid-cols-2 border border-static-grey/20 bg-[#0c0c0c] p-4">
              <div>
                <p className="mb-3 font-[var(--font-data)] text-xs font-bold text-signal-green">
                  &gt; TEAM_MEMBERS_MANIFEST
                </p>
                <MemberEditor teamId={team.id} members={team.members} />

                <div className="mt-5 border-t border-static-grey/20 pt-3 flex items-end gap-2">
                  <div className="flex-1">
                    <label className="mb-1 block font-[var(--font-data)] text-xs text-static-grey/80">
                      rename_team
                    </label>
                    <input
                      value={nameEdit}
                      onChange={(e) => setNameEdit(e.target.value)}
                      className="w-full border border-static-grey/30 bg-[#050505] px-2.5 py-1.5 font-[var(--font-data)] text-xs text-signal-white focus:border-signal-green focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={handleRename}
                    disabled={isPending || nameEdit === team.name}
                    className="border border-corruption-violet bg-corruption-violet px-3 py-1.5 font-[var(--font-display)] text-xs font-bold text-void hover:bg-transparent hover:text-corruption-violet disabled:opacity-40 transition-colors"
                  >
                    ./save
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-3 font-[var(--font-data)] text-xs font-bold text-signal-green">
                  &gt; PAYMENT_PROOF_SCREENSHOT
                </p>
                {team.paymentScreenshotUrl ? (
                  <ScreenshotLightbox src={team.paymentScreenshotUrl} alt="Payment screenshot" />
                ) : (
                  <p className="font-[var(--font-data)] text-xs text-static-grey/60">
                    # No screenshot uploaded.
                  </p>
                )}

                {team.status === "REJECTED" && team.rejectionReason && (
                  <div className="mt-3 border border-corruption-violet/40 bg-corruption-violet/5 p-2.5">
                    <p className="font-[var(--font-data)] text-xs text-corruption-violet">
                      &gt; REJECTION REASON: {team.rejectionReason}
                    </p>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-2 border-t border-static-grey/20 pt-3">
                  <button
                    onClick={handleConfirm}
                    disabled={isPending || team.status === "CONFIRMED"}
                    className="border border-signal-green bg-signal-green px-4 py-1.5 font-[var(--font-display)] text-xs font-bold text-void hover:bg-transparent hover:text-signal-green disabled:opacity-40 transition-colors"
                  >
                    ./confirm_team
                  </button>
                  {!showRejectInput ? (
                    <button
                      onClick={() => setShowRejectInput(true)}
                      disabled={isPending || team.status === "REJECTED"}
                      className="border border-corruption-violet px-4 py-1.5 font-[var(--font-display)] text-xs font-bold text-corruption-violet hover:bg-corruption-violet hover:text-void disabled:opacity-40 transition-colors"
                    >
                      ./reject_team
                    </button>
                  ) : (
                    <div className="flex w-full flex-col gap-2 sm:flex-row mt-2">
                      <input
                        placeholder="Rejection reason (optional)"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="flex-1 border border-corruption-violet/50 bg-[#050505] px-2.5 py-1.5 font-[var(--font-data)] text-xs text-signal-white focus:border-corruption-violet focus:outline-none"
                      />
                      <button
                        onClick={handleReject}
                        disabled={isPending}
                        className="border border-corruption-violet bg-corruption-violet px-3 py-1.5 font-[var(--font-display)] text-xs font-bold text-void hover:bg-transparent hover:text-corruption-violet"
                      >
                        ./confirm_reject
                      </button>
                    </div>
                  )}
                </div>
                {actionError && (
                  <p className="mt-2 font-[var(--font-data)] text-xs text-corruption-violet">
                    &gt; error: {actionError}
                  </p>
                )}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
