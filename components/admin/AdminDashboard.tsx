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

interface SponsorInquiry {
  id: string;
  orgName: string;
  contactName: string;
  email: string;
  message: string | null;
  createdAt: string;
}

type StatusFilter = "ALL" | "PENDING_VERIFICATION" | "CONFIRMED" | "REJECTED";

const FILTERS: StatusFilter[] = ["ALL", "PENDING_VERIFICATION", "CONFIRMED", "REJECTED"];
const FILTER_LABELS: Record<StatusFilter, string> = {
  ALL: "All",
  PENDING_VERIFICATION: "Pending",
  CONFIRMED: "Confirmed",
  REJECTED: "Rejected",
};

/**
 * Filtering and pagination are both server-driven now (app/admin/page.tsx
 * reads these from the URL and queries accordingly) — this component just
 * renders what it's given and links to the next URL state. Previously
 * this fetched *every* team unconditionally and filtered client-side,
 * which meant the query itself had no upper bound as the table grows.
 */
export function AdminDashboard({
  teams,
  sponsorInquiries,
  counts,
  currentStatus,
  currentPage,
  totalPages,
}: {
  teams: Team[];
  sponsorInquiries: SponsorInquiry[];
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
    <div className="space-y-12">
      <section>
        <div className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <Link
              key={f}
              href={filterHref(f)}
              className={`border px-3 py-1.5 font-[var(--font-data)] text-xs ${
                currentStatus === f
                  ? "border-signal-green text-signal-green"
                  : "border-static-grey/40 text-static-grey hover:border-signal-green/60"
              }`}
            >
              {FILTER_LABELS[f]} ({counts[f]})
            </Link>
          ))}
        </div>

        <div className="overflow-x-auto border border-static-grey/30">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-static-grey/30 font-[var(--font-data)] text-xs text-static-grey">
                <th className="px-3 py-2">Team</th>
                <th className="px-3 py-2">Members</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Submitted</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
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
                  <td colSpan={5} className="px-3 py-6 text-center text-static-grey">
                    No teams here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="mt-4 flex items-center gap-3 font-[var(--font-data)] text-xs">
            {currentPage > 1 ? (
              <Link href={pageHref(currentPage - 1)} className="text-signal-green hover:underline">
                ← PREV
              </Link>
            ) : (
              <span className="text-static-grey/40">← PREV</span>
            )}
            <span className="text-static-grey">
              PAGE {currentPage} / {totalPages}
            </span>
            {currentPage < totalPages ? (
              <Link href={pageHref(currentPage + 1)} className="text-signal-green hover:underline">
                NEXT →
              </Link>
            ) : (
              <span className="text-static-grey/40">NEXT →</span>
            )}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 font-[var(--font-display)] text-lg font-bold text-signal-white">
          Sponsor inquiries ({sponsorInquiries.length})
        </h2>
        {sponsorInquiries.length === 0 ? (
          <p className="text-sm text-static-grey">None yet.</p>
        ) : (
          <div className="space-y-3">
            {sponsorInquiries.map((s) => (
              <div key={s.id} className="border border-static-grey/30 p-4 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-[var(--font-display)] font-bold text-signal-white">
                    {s.orgName}
                  </p>
                  <p className="font-[var(--font-data)] text-xs text-static-grey">
                    {new Date(s.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <p className="mt-1 text-static-grey">
                  {s.contactName} · {s.email}
                </p>
                {s.message && <p className="mt-2 text-signal-white">{s.message}</p>}
              </div>
            ))}
          </div>
        )}
      </section>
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
      <tr className="border-b border-static-grey/20">
        <td className="px-3 py-2 text-signal-white">{team.name}</td>
        <td className="px-3 py-2 text-static-grey">{team.members.length}</td>
        <td className="px-3 py-2">
          <StatusBadge status={team.status} />
        </td>
        <td className="px-3 py-2 font-[var(--font-data)] text-xs text-static-grey">
          {new Date(team.createdAt).toLocaleDateString()}
        </td>
        <td className="px-3 py-2">
          <button
            onClick={onToggle}
            className="font-[var(--font-data)] text-xs text-signal-green hover:underline"
          >
            {expanded ? "CLOSE" : "VIEW →"}
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="border-b border-static-grey/20 bg-signal-white/[0.02]">
          <td colSpan={5} className="px-3 py-4">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-2 font-[var(--font-data)] text-xs text-static-grey">MEMBERS</p>
                <MemberEditor teamId={team.id} members={team.members} />

                <div className="mt-4 flex items-end gap-2">
                  <div className="flex-1">
                    <label className="mb-1 block font-[var(--font-data)] text-xs text-static-grey">
                      Team name
                    </label>
                    <input
                      value={nameEdit}
                      onChange={(e) => setNameEdit(e.target.value)}
                      className="w-full border border-static-grey/40 bg-transparent px-2 py-1 text-sm text-signal-white focus:border-signal-green"
                    />
                  </div>
                  <button
                    onClick={handleRename}
                    disabled={isPending || nameEdit === team.name}
                    className="border border-static-grey/50 px-3 py-1.5 text-xs text-static-grey hover:border-signal-green hover:text-signal-green disabled:opacity-40"
                  >
                    SAVE
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-2 font-[var(--font-data)] text-xs text-static-grey">
                  PAYMENT SCREENSHOT
                </p>
                {team.paymentScreenshotUrl ? (
                  <ScreenshotLightbox src={team.paymentScreenshotUrl} alt="Payment screenshot" />
                ) : (
                  <p className="text-sm text-static-grey">None uploaded.</p>
                )}

                {team.status === "REJECTED" && team.rejectionReason && (
                  <p className="mt-3 text-sm text-corruption-violet">
                    Rejected — reason: {team.rejectionReason}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={handleConfirm}
                    disabled={isPending || team.status === "CONFIRMED"}
                    className="border border-signal-green px-4 py-2 text-xs font-bold text-signal-green hover:bg-signal-green hover:text-void disabled:opacity-40"
                  >
                    CONFIRM
                  </button>
                  {!showRejectInput ? (
                    <button
                      onClick={() => setShowRejectInput(true)}
                      disabled={isPending || team.status === "REJECTED"}
                      className="border border-corruption-violet px-4 py-2 text-xs font-bold text-corruption-violet hover:bg-corruption-violet hover:text-void disabled:opacity-40"
                    >
                      REJECT
                    </button>
                  ) : (
                    <div className="flex w-full flex-col gap-2 sm:flex-row">
                      <input
                        placeholder="Reason (optional)"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="flex-1 border border-corruption-violet/50 bg-transparent px-2 py-1.5 text-xs text-signal-white focus:border-corruption-violet"
                      />
                      <button
                        onClick={handleReject}
                        disabled={isPending}
                        className="border border-corruption-violet px-4 py-1.5 text-xs font-bold text-corruption-violet hover:bg-corruption-violet hover:text-void"
                      >
                        CONFIRM REJECT
                      </button>
                    </div>
                  )}
                </div>
                {actionError && (
                  <p className="mt-2 text-xs text-corruption-violet">{actionError}</p>
                )}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
