import type { Metadata } from "next";
import type { TeamStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { TerminalWindow } from "@/components/ui/TerminalWindow";

export const metadata: Metadata = {
  title: "Admin — Dead Drop CTF",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 20;
const VALID_STATUSES: TeamStatus[] = ["PENDING_VERIFICATION", "CONFIRMED", "REJECTED"];

interface PageProps {
  searchParams: Promise<{ page?: string; status?: string }>;
}

export default async function AdminPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const requestedPage = Number.parseInt(params.page ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const status =
    params.status && VALID_STATUSES.includes(params.status as TeamStatus)
      ? (params.status as TeamStatus)
      : undefined;

  const where = status ? { status } : {};

  const [teams, totalCount, statusCounts] = await Promise.all([
    prisma.team.findMany({
      where,
      include: { members: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.team.count({ where }),
    prisma.team.groupBy({ by: ["status"], _count: true }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const counts = {
    ALL: statusCounts.reduce((sum, s) => sum + s._count, 0),
    PENDING_VERIFICATION:
      statusCounts.find((s) => s.status === "PENDING_VERIFICATION")?._count ?? 0,
    CONFIRMED: statusCounts.find((s) => s.status === "CONFIRMED")?._count ?? 0,
    REJECTED: statusCounts.find((s) => s.status === "REJECTED")?._count ?? 0,
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
      <TerminalWindow title="$ ./admin --root-session" maxWidth="full" minHeight="lg">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-static-grey/20 pb-4">
            <div>
              <p className="font-[var(--font-data)] text-xs text-signal-green">
                ● ROOT_SESSION_ACTIVE
              </p>
              <h1 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-signal-white">
                TEAM REGISTRATION MANIFEST
              </h1>
              <p className="font-[var(--font-data)] text-xs text-static-grey/70 mt-0.5">
                # {counts.ALL} total teams · {counts.PENDING_VERIFICATION} pending verification
              </p>
            </div>
            <LogoutButton />
          </div>

          <AdminDashboard
            teams={teams.map((t) => ({ ...t, createdAt: t.createdAt.toISOString() }))}
            counts={counts}
            currentStatus={status ?? "ALL"}
            currentPage={page}
            totalPages={totalPages}
          />
        </div>
      </TerminalWindow>
    </div>
  );
}
