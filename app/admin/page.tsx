import type { Metadata } from "next";
import type { TeamStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { LogoutButton } from "@/components/admin/LogoutButton";

// middleware.ts already gates every request to this route — this page
// assumes it only ever renders for an authenticated admin.
export const metadata: Metadata = {
  title: "Admin — Dead Drop CTF",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 20;
const VALID_STATUSES: TeamStatus[] = ["PENDING_VERIFICATION", "CONFIRMED", "REJECTED"];

interface PageProps {
  searchParams: Promise<{ page?: string; status?: string }>;
}

/**
 * Server-side pagination + filtering — the team table used to fetch
 * *every* team unconditionally on every load. Fine at ~30 teams, but the
 * query itself was unbounded, so nothing stopped it from getting
 * expensive as the table grows (or floods, if rate limiting hadn't also
 * been added). Filtering happens in the WHERE clause now, not after the
 * fact in the browser, so the two work together instead of the client
 * filtering an already-fully-fetched list.
 */
export default async function AdminPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const requestedPage = Number.parseInt(params.page ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const status =
    params.status && VALID_STATUSES.includes(params.status as TeamStatus)
      ? (params.status as TeamStatus)
      : undefined;

  const where = status ? { status } : {};

  const [teams, totalCount, statusCounts, sponsorInquiries] = await Promise.all([
    prisma.team.findMany({
      where,
      include: { members: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.team.count({ where }),
    prisma.team.groupBy({ by: ["status"], _count: true }),
    prisma.sponsorInquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 50, // sponsor inquiries are rare — a simple cap, not full pagination
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const counts = {
    ALL: statusCounts.reduce((sum, s) => sum + s._count, 0),
    PENDING_VERIFICATION: statusCounts.find((s) => s.status === "PENDING_VERIFICATION")?._count ?? 0,
    CONFIRMED: statusCounts.find((s) => s.status === "CONFIRMED")?._count ?? 0,
    REJECTED: statusCounts.find((s) => s.status === "REJECTED")?._count ?? 0,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="font-[var(--font-display)] text-sm text-signal-green">
            DEAD DROP CTF — ADMIN
          </p>
          <h1 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-signal-white">
            {counts.ALL} teams registered
          </h1>
        </div>
        <LogoutButton />
      </div>

      <AdminDashboard
        teams={teams.map((t) => ({ ...t, createdAt: t.createdAt.toISOString() }))}
        sponsorInquiries={sponsorInquiries.map((s) => ({
          ...s,
          createdAt: s.createdAt.toISOString(),
        }))}
        counts={counts}
        currentStatus={status ?? "ALL"}
        currentPage={page}
        totalPages={totalPages}
      />
    </div>
  );
}
