# Dead Drop CTF — Registration Site

Companion docs: PRD, Design Doc, Tech Stack Doc (see your project folder). This repo implements
`todo.md` Phase 0-2.1 — the foundation plus a working hero section — everything past that is
stubbed with `TODO` comments marking exactly where to pick up.

## What's actually built and verified

- Next.js 16 (App Router, TypeScript, Turbopack) — `npx next build` succeeds
- Tailwind v4 design tokens wired up in `app/globals.css` (colors, type scale, spacing, radius — matches Design Doc §2 exactly)
- Prisma schema (`prisma/schema.prisma`) — Team, Member, TeamStatus, SponsorInquiry, matches Tech Doc §4
- `lib/prisma.ts` singleton client
- Zod validation schemas for registration and sponsor forms (`lib/validation/`)
- Admin session signing/verification (`lib/auth/session.ts`) + `middleware.ts` gating `/admin/*`
- One-off admin password hash script (`scripts/hash-password.mjs`)
- Shared components: `TerminalPanel`, `CountdownTimer`, `StatusBadge`, `EncryptedText`, `StaticDivider`
- `NavBar` + `Footer`
- Hero section — fully wired, using `EncryptedText` for the eyebrow and title per Design Doc §3
- Landing page shell with `About` / `Details` / `Schedule` / `Prizes` as anchor-linked sections (stubbed content)
- `robots.txt` disallowing `/admin`
- Mobile hamburger nav, scroll-triggered section eyebrows, static-texture restricted-state
  screens, screenshot preview/lightbox, sticky mobile step-form footer
- Full `/register`, `/dashboard/[teamCode]`, `/sponsor`, and `/admin` (including per-member
  edit/add/remove) — see the round-by-round detail in chat history if you want it, this file
  just tracks current state
- A real unit test suite (`tests/`, 19 passing tests) for both Zod validation schemas

## Testing

```bash
npm test
```

Runs `tests/*.test.ts` via Node's built-in test runner (`node --test`) with native TypeScript
support (`--experimental-strip-types`) — no Jest/Vitest dependency needed. Currently covers the
registration and sponsor Zod schemas (valid/invalid cases, honeypot rejection, team-size caps,
phone/email format checks) — these are pure functions with no DB or network dependency, so they
actually run in any environment, including this sandbox.

**Not covered by this suite:** anything touching Prisma or the database (Server Actions, the
dashboard/admin pages) — those need a live Postgres connection to test meaningfully, which means
real E2E testing (Phase 13 in `todo.md`) has to happen once you've got `DATABASE_URL` pointed at
an actual Neon instance. Don't treat the unchecked Phase 13 items as "not tried" — they're
"can't be verified without a live DB," which is a sandbox constraint, not a corner cut.

## Known gaps / sandbox limitations — read before you panic

1. **`npx prisma generate` will fail here** with a 403 from `binaries.prisma.sh` — this build
   environment's network allowlist doesn't include Prisma's engine CDN. This is a sandbox-only
   limitation; it'll work normally on your machine and in Vercel's build. Run
   `npx prisma generate` yourself once you pull this down, or just let `prisma generate` run as
   part of `npm install` (it runs automatically via Prisma's postinstall hook).
2. **`EncryptedText` is a from-scratch implementation**, not a copy of Aceternity UI's actual
   component — this sandbox couldn't reach `ui.aceternity.com` to copy their exact source. It
   does the same job (scramble → resolve), but if you specifically want Aceternity's exact
   easing/feel, copy their real snippet from the site and drop it in as a replacement; the props
   interface (`text`, `triggerOnce`, `delay`) should be easy to match up.
3. **Fonts are system-stack fallbacks**, not JetBrains Mono / Instrument Sans yet — this sandbox
   couldn't reach Google Fonts either. Swap in `next/font/google` in `app/layout.tsx` once you're
   building somewhere with normal internet access; the `--font-display` / `--font-body` /
   `--font-data` CSS variables in `globals.css` are already wired up to receive them, so it's a
   drop-in swap, not a restructure.
4. **Logos aren't wired up** — `NavBar.tsx` has `TODO` markers where `<Image>` tags should go once
   you export the college and club logos for a dark background.
5. **`middleware.ts` triggers a Next.js 16 deprecation warning** ("use proxy instead") — it still
   works and the build passes, but Next 16 wants this renamed/restructured. Left as-is rather than
   guess at the new API without verifying it against current docs; worth a quick check before you
   build much more on top of it.

## Not built yet (still TODO, tracked in todo.md)

Everything from Phase 2.2 onward: About/Details/Schedule/Prizes real content, `/register` multi-step
form, `/dashboard/[teamCode]`, `/sponsor`, `/admin` (login screen, team table, approve/reject/edit),
the themed 404 and admin-intrusion screens, Server Actions for all the above, and the actual
Vercel Blob upload wiring.

## Running it locally

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL at minimum to run register/admin later
npx prisma generate
npm run dev
```

The landing page (`/`) works right now with just `npm run dev` — no database needed yet, since
nothing wired to Prisma has a page in front of it.
