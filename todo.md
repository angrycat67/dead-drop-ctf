# Dead Drop CTF — Master Todo List

> Derived from: [PRD](file:///d:/Tech%20Habba/acharya-ctf-2026/prd), [Design Doc](file:///d:/Tech%20Habba/acharya-ctf-2026/design%20doc), [Tech Doc](file:///d:/Tech%20Habba/acharya-ctf-2026/tech)

---

## Phase 0 — Project Bootstrap & Infrastructure

### 0.1 Next.js Project Setup
- [x] Initialize Next.js 15 project with App Router and TypeScript
- [x] Configure `tsconfig.json` with strict mode
- [x] Set up the proposed folder structure (`app/`, `lib/`, `components/`, `prisma/`)
- [x] Create `.env.example` with all required env vars documented (`DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `NEXT_PUBLIC_EVENT_DATE`)

### 0.2 Tailwind CSS & Design Tokens
- [x] Install and configure Tailwind CSS
- [ ] Define design tokens as CSS variables / Tailwind theme extensions:
  - [ ] **Void** `#070A08` — base background
  - [ ] **Signal Green** `#4AFF91` — primary accent
  - [ ] **Corruption Violet** `#9B5CFF` — secondary accent (restricted/error states only)
  - [ ] **Static Grey** `#8FA398` — muted text/borders/disabled
  - [ ] **Signal White** `#E9FFF2` — primary text
  - [ ] **Alert Red** `#FF4545` — destructive admin actions only
- [x] Set up type scale (base 16px, ratio ~1.25): `12 / 14 / 16 / 20 / 25 / 31 / 39 / 49 / 64`
- [x] Configure fonts:
  - [ ] **Display / system voice** — JetBrains Mono (or Space Mono), bold/extrabold
  - [ ] **Body / human voice** — Instrument Sans (or General Sans), regular/medium
  - [ ] **Data / utility** — JetBrains Mono, regular, smaller size
- [x] Define spacing scale: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px`
- [x] Set shape tokens: `2px` radius on buttons/inputs, `0px` on panels
- [x] Set border tokens: `1px` hairline Static Grey (structural), `1px` Signal Green with subtle glow (active/focused)

### 0.3 Database Setup (Neon + Prisma)
- [ ] Create Neon Postgres project (free tier)
- [ ] Create a dev branch in Neon for local development
- [x] Install Prisma and `@prisma/client`
- [ ] Write `prisma/schema.prisma` with:
  - [ ] `Team` model (id, name, accessCode `@unique`, status, paymentScreenshotUrl, rejectionReason, createdAt, updatedAt, members relation, `@@index([status])`)
  - [ ] `Member` model (id, teamId, name, college, collegeEmail, phone, isCaptain, `onDelete: Cascade` on relation)
  - [ ] `TeamStatus` enum (PENDING_VERIFICATION, CONFIRMED, REJECTED)
  - [ ] `SponsorInquiry` model (id, orgName, contactName, email, message, createdAt)
- [ ] Run `prisma migrate dev` to create initial migration
- [x] Create `lib/prisma.ts` — singleton Prisma client instance
- [x] Add `prisma generate && prisma migrate deploy && next build` as the Vercel build command

### 0.4 File Storage Setup (Vercel Blob)
- [x] Install `@vercel/blob`
- [x] Create `lib/blob.ts` — helper for uploading payment screenshots
- [x] Implement client-side image compression before upload (cap ~800px wide, convert to WebP/JPEG)
- [ ] Configure `BLOB_READ_WRITE_TOKEN` env var in Vercel dashboard

### 0.5 Validation Schemas (Zod)
- [x] Install `zod`, `react-hook-form`, `@hookform/resolvers`
- [x] Create `lib/validation/registration.ts`:
  - [x] Team name validation
  - [x] Captain fields: name (required), college (required), college email (required, format validated), phone (required, India format)
  - [x] Additional members (0–2): name (required), college (required), college email (required), phone (optional)
  - [x] Payment screenshot (required, file type/size check)
- [x] Create `lib/validation/sponsor.ts`:
  - [x] Org name, contact name, email, message (optional)
- [x] Ensure schemas are reused for both client-side and server-side validation

### 0.6 Auth Setup (Admin)
- [x] Install `jose` (or `iron-session`) for signed/encrypted cookie sessions
- [x] Install `bcrypt` (or `argon2`) for password hashing
- [x] Create a one-off script to generate `ADMIN_PASSWORD_HASH` from a plaintext password
- [x] Create `lib/auth/session.ts`:
  - [x] `signSession()` — create signed JWT / encrypted cookie
  - [x] `verifySession()` — validate admin cookie
- [x] Create `middleware.ts`:
  - [x] Check admin session cookie on every `/admin/*` route
  - [x] Redirect to admin login/intrusion screen if missing or invalid
- [ ] Set `SESSION_SECRET` env var

### 0.7 Key Dependencies
- [x] Install `nanoid` — for generating unguessable access codes (~21 chars)
- [x] Install `lucide-react` — consistent icon set for domain panels
- [x] Copy in Aceternity UI components (Encrypted Text, etc.) — not installed as a package

### 0.8 SEO & Robots
- [x] Create `robots.txt` with `Disallow: /admin`
- [x] Exclude `/admin` from `sitemap.xml`
- [x] Set up proper `<title>` and `<meta>` tags per page

---

## Phase 1 — Shared UI Components

### 1.1 EncryptedText Wrapper
- [x] Integrate Aceternity UI's Encrypted Text component
- [x] Create a wrapper component with props: `text`, `triggerOnce`, `delay`
- [x] Respect `prefers-reduced-motion` — render final text instantly with no scramble
- [ ] Limit usage to exactly 4 placements: hero title, section eyebrows, admin gate headline, 404 headline

### 1.2 TerminalPanel Component
- [x] Bordered panel with `0px` radius, `1px` Static Grey hairline border
- [x] Hover state: border shifts Static Grey → Signal Green, subtle lift
- [ ] Signal Green glow via `box-shadow` on active/important panels (not heavy neon blur)

### 1.3 CountdownTimer Component
- [x] Counts down to `NEXT_PUBLIC_EVENT_DATE` (Nov 2, 2026)
- [x] Terminal-readout style: `DAYS : HRS : MIN : SEC`
- [ ] Display font (JetBrains Mono bold)
- [x] No Encrypted Text on the changing digits — they need to be instantly readable
- [x] Responsive: stacks 2x2 on mobile instead of 1x4

### 1.4 StatusBadge Component
- [x] Dot + label indicator for team status
- [x] Colors: Signal Green (CONFIRMED), Corruption Violet (REJECTED), Static Grey (PENDING)
- [x] Mono/data face typography

### 1.5 Static Noise Divider
- [x] Thin (~40px tall) horizontal static/noise strip for section dividers
- [x] Use a small tileable PNG or CSS-only noise filter
- [x] Static, not animated (cheap and non-distracting)
- [x] Replaces plain `<hr>` between landing page sections

### 1.6 Navigation Bar
- [ ] Club logo (small) + College logo (larger, more prominent)
- [x] Nav links: About · Details · Schedule · Prizes · Sponsor · [Register →]
- [x] Nav links scroll to anchor sections on landing page
- [x] Sponsor and Register are standalone page links
- [x] "Register →" styled as primary CTA button
- [x] Mobile responsive: hamburger or condensed nav
- [ ] Mono/display font for nav items

### 1.7 Footer
- [x] Club logo + college logo
- [x] Sponsor link
- [x] Register link
- [x] Contact info (Instagram/WhatsApp/email — whatever The Big O uses)

---

## Phase 2 — Landing Page (`/`)

### 2.1 Hero Section
- [x] Full hero with Void background
- [ ] Eyebrow: `> SIGNAL DETECTED...` — Encrypted Text decrypt-in, runs once per session
- [ ] Title: `DEAD DROP CTF` — huge (64px+ desktop, fluid down to ~40px mobile), Encrypted Text glitch-in on first load only
- [ ] Subline: `02 NOV 2026 · ACHARYA CAMPUS · 10-12HR JEOPARDY` — mono/data face
- [x] Countdown timer component (§1.3)
- [ ] Two CTA buttons: `[ REGISTER NOW → ]` (primary, Signal Green) and `[ ↓ VIEW DETAILS ]` (secondary, ghost)
- [x] Aceternity UI components for animated polish
- [x] Hero title does NOT re-animate on scroll, only on first page load

### 2.2 About Section
- [x] Section eyebrow: decrypt-in on first scroll into view (Encrypted Text, short string)
- [x] 2–3 short paragraphs in body voice (Instrument Sans) explaining the Dead Drop premise
- [ ] One supporting visual (illustration/texture, not stock hacker photo)
- [x] Static noise divider above this section

### 2.3 Details Section — Domains & Rules
- [ ] Section eyebrow: decrypt-in
- [ ] 7 domain panels in a grid (4-col desktop, 2-col mobile):
  - [x] Web Exploitation (`< / >` icon)
  - [x] Steganography
  - [x] Digital Forensics
  - [x] Reverse Engineering
  - [x] OSINT (magnifying glass icon)
  - [x] Cryptography (lock icon)
  - [x] Misc
- [x] Each panel: bordered TerminalPanel, mono label, one-line description in body face, simple line-icon (Lucide)
- [ ] Hover: border Static Grey → Signal Green, subtle lift
- [x] Rules section below domains: short directive list (not numbered — independent rules, not a sequence)
- [ ] Static noise divider above this section

### 2.4 Schedule Section
- [ ] Section eyebrow: decrypt-in
- [ ] Event-day timeline (this IS sequential, so numbering/ordering is justified):
  - [ ] 09:00 — Reporting
  - [ ] 10:00 — Flag drop
  - [ ] (fill in remaining schedule items once timings are locked)
- [ ] Mono/data face for times, body face for descriptions
- [ ] Static noise divider above this section

### 2.5 Prizes Section
- [x] 🥇 ₹8,000 · 🥈 ₹5,000 · 🥉 ₹3,000
- [x] 3 terminal-styled panels (TerminalPanel component)
- [ ] Static noise divider above this section

### 2.6 Landing Page Motion & Interactions
- [ ] Scroll reveals: sections fade/slide in (150–200ms, subtle — not a signature moment)
- [ ] All motion respects `prefers-reduced-motion`
- [ ] Generous section padding (64–96px vertical on desktop)

---

## Phase 3 — Registration (`/register`)

### 3.1 Multi-Step Form Structure
- [x] Step indicator: thin mono progress bar `01 → 02 → 03 → 04`
- [x] Each step validates before advancing
- [x] Sticky "Back / Continue" footer on mobile
- [x] React Hook Form + Zod for validation (shared schemas from `lib/validation/registration.ts`)

### 3.2 Step 1 — Team Info & Captain Details
- [x] Team name input
- [x] Captain: name, college, college email, phone — all required
- [x] College email format validation
- [x] Phone format validation (India format)
- [x] Honeypot hidden field for spam prevention

### 3.3 Step 2 — Additional Members
- [x] Add 0–2 additional members (each optional to add, but once added: name and college required)
- [x] Per member: name, college, college email, phone (phone optional)
- [x] College email format validation on each member
- [x] "Add member" / "Remove member" controls

### 3.4 Step 3 — Payment
- [ ] Display QR code image for ₹300 UPI payment
- [x] Clear instruction: ₹300 flat per team regardless of size
- [ ] Upload payment screenshot:
  - [x] Client-side compression (cap ~800px, WebP/JPEG)
  - [x] File type and size validation
  - [ ] Preview of uploaded screenshot

### 3.5 Step 4 — Confirmation Screen
- [x] Display generated team access code/link prominently
- [x] "Copy link" button — highly visible, primary CTA
- [x] Clear warning: this is the ONLY place this link is delivered — no email backup
- [x] Make this screen unmissable (prominent styling, can't accidentally skip)
- [ ] Show team name and submitted details summary

### 3.6 Server Action — Submit Registration
- [x] Validate all fields server-side with Zod schemas
- [x] Upload payment screenshot to Vercel Blob, get URL
- [x] Generate `accessCode` with `nanoid` (~21 chars)
- [x] Create Team record (status: `PENDING_VERIFICATION`) + Member records in database
- [x] Store `paymentScreenshotUrl` — URL only, never binary in Postgres
- [x] Return access code/link directly in the response
- [x] Honeypot check — reject if hidden field is filled

### 3.7 Registration Page Design
- [x] Kept legible/trustworthy — this is a "trust" page, minimal glitch effects
- [x] Form inputs: `2px` radius, `1px` borders
- [x] Focus ring: Signal Green on every interactive element
- [x] Mobile-first: must work cleanly on small screens

---

## Phase 4 — Team Dashboard (`/dashboard/[teamCode]`)

### 4.1 Layout & Content
- [x] Single calm panel, minimal nav — this page has one job (check status)
- [ ] Display:
  - [x] Team name
  - [x] Current status with StatusBadge: Pending Verification / Confirmed / Rejected
  - [x] Rejection reason (if rejected)
  - [x] Members list
  - [x] Payment screenshot thumbnail (for captain's own reference)
  - [x] Event details reminder: venue (Acharya campus), date (Nov 2), time (once set)

### 4.2 Server Component
- [x] Read Team by `accessCode` from URL params
- [x] If no team found, show themed error / redirect to 404
- [x] No edit capability in v1 — view only
- [x] Treat access code as bearer token — don't log in analytics, don't expose beyond URL

---

## Phase 5 — Sponsorship Page (`/sponsor`)

### 5.1 Sponsor Pitch Section
- [ ] Short pitch in body voice (Instrument Sans):
  - [x] What Dead Drop CTF is
  - [x] Expected turnout (~80 students, intercollege reach)
  - [ ] What visibility a sponsor gets (logo placement, shoutouts — fill in once perks/tiers decided)
- [x] Calm, legible design — "trust" page, minimal glitch effects

### 5.2 Contact Form
- [x] Fields: org name, contact name, email, message (optional)
- [x] React Hook Form + Zod validation (shared schema from `lib/validation/sponsor.ts`)
- [x] Honeypot hidden field for spam prevention
- [x] Submit button: `[ SEND INQUIRY → ]`

### 5.3 Direct Contact Info
- [x] Display direct contact on the page itself (email / Instagram / WhatsApp)
- [x] So a sponsor in a hurry isn't solely relying on the form

### 5.4 Server Action — Submit Inquiry
- [x] Validate with Zod server-side
- [x] Write `SponsorInquiry` record to database
- [x] Honeypot check
- [x] Show success confirmation on submit
- [x] No automatic notification — organizer checks in `/admin` periodically

### 5.5 Sponsor Page Nav
- [ ] Same site nav, "Sponsor" highlighted as active

---

## Phase 6 — Admin Dashboard (`/admin`)

### 6.1 Admin Login
- [x] Route: `app/admin/login/page.tsx`
- [x] Password input (single admin credential for v1)
- [ ] API Route Handler: `app/api/admin/login/route.ts`
  - [ ] Compare submitted password against `ADMIN_PASSWORD_HASH` (bcrypt/argon2)
  - [ ] On success: set HTTP-only, `Secure`, signed session cookie
  - [ ] On failure: show themed "intrusion" screen (§6.6)

### 6.2 Admin Layout & Gate
- [ ] `app/admin/layout.tsx` wraps all admin routes
- [x] `middleware.ts` checks admin session cookie on every `/admin/*` route
- [x] Redirect to login/intrusion screen if not authenticated

### 6.3 Team Management Table
- [x] Dense table layout, mono data face throughout
- [x] Columns: Team name, Status, Member count, Submission time, Payment screenshot thumbnail
- [x] Filter by status: All / Pending / Confirmed / Rejected
- [x] Expandable row for full detail view

### 6.4 Per-Team Actions
- [x] View full team details (all members, all fields)
- [ ] View payment screenshot full-size
- [x] **Confirm** — set status to CONFIRMED
- [x] **Reject** — set status to REJECTED, with optional reason text input
- [ ] **Edit** — modify any field:
  - [ ] Team name
  - [x] Member info (name, college, email, phone)
  - [x] Swap/add/remove a member
  - [x] Handle edge cases: wrong email, member drop-out, duplicate payment
- [ ] Alert Red used ONLY for destructive/irreversible actions
- [x] Rejected status uses Corruption Violet (not red — rejection is fixable, not final)

### 6.5 Sponsor Inquiries Section
- [x] List of all `SponsorInquiry` records
- [x] Show: org name, contact name, email, message, timestamp
- [x] So nothing gets missed

### 6.6 Admin Gate — Themed Error Screen
- [x] Full-bleed Void background, heavier static texture
- [x] Corruption Violet border and text
- [x] Eyebrow: `EXTERNAL USER PROTOCOL INITIATED` (Encrypted Text decrypt reveal)
- [x] Headline: self-aware humor line (original copy, not borrowed meme — e.g. *"nice try. this channel isn't for you."*)
- [x] Single button back to public site
- [x] No admin hints, no password field visible until they reach the real login route

### 6.7 Admin Page Design
- [x] Purely functional — no atmosphere effects, no glitch, no decorative elements
- [x] Dense, data-focused layout
- [x] Mono data face throughout
- [x] This is a work tool, not part of the theme experience
- [x] Visible keyboard focus ring (Signal Green) on every interactive element

---

## Phase 7 — Error States

### 7.1 404 Page (`app/not-found.tsx`)
- [x] Full-bleed Void background, lighter static texture than admin gate
- [x] Eyebrow: `SIGNAL LOST` (Encrypted Text decrypt reveal)
- [x] Headline: `THIS FREQUENCY DOESN'T EXIST`
- [x] One line of body copy
- [x] One button: link back home
- [x] Keep it short — a 404 is a dead end, don't make someone read a paragraph to leave

### 7.2 Error State Design Consistency
- [x] Same visual family as admin gate, one notch lighter
- [x] Corruption Violet palette for "interference" / "restricted" moments
- [x] Respects `prefers-reduced-motion`

---

## Phase 8 — Motion, Interactions & Polish

### 8.1 Page Load Animations
- [ ] Hero title: Encrypted Text decrypt reveal, runs once per session (not on every visit/scroll)
- [ ] Section eyebrows: decrypt-in first time each section scrolls into view

### 8.2 Scroll Reveals
- [ ] Sections fade/slide in lightly (150–200ms)
- [ ] Subtle polish, not a signature moment

### 8.3 Hover States
- [ ] Panel borders: Static Grey → Signal Green on hover
- [ ] Buttons: slight glow intensification (not a color change — keeps palette disciplined)

### 8.4 Nav Interaction
- [ ] "Channel tuning" flicker effect on nav clicks (from Signal Interference system)

### 8.5 Reduced Motion Support
- [ ] All animations respect `prefers-reduced-motion`
- [ ] Encrypted Text → renders straight to final text, no scramble
- [ ] Static/flicker → becomes a plain visual texture
- [ ] Scroll reveals → instant, no transition
- [ ] Nav flicker → disabled

---

## Phase 9 — Copy & Content

### 9.1 System Voice Copy
- [ ] Status/system messages in transmission style: `SIGNAL ACQUIRED — REGISTRATION OPEN`
- [ ] Errors in theme: `THIS FREQUENCY DOESN'T EXIST`
- [ ] Buttons say exactly what happens: `REGISTER NOW`, `SEND INQUIRY`
- [ ] Mono/display typeface

### 9.2 Human Voice Copy
- [ ] About section: plain, human sentences (theme lives in system voice, not body copy)
- [ ] Rules: clear, direct
- [ ] Domain descriptions: accessible, not gatekeep-y
- [ ] Sans/body typeface (Instrument Sans)

### 9.3 Content to Write
- [ ] About section: Dead Drop premise, 2–3 short paragraphs
- [ ] 7 domain descriptions (one line each)
- [ ] Rules list
- [ ] Schedule timeline (once timings are confirmed)
- [ ] Sponsor pitch text
- [ ] Admin gate humor copy (original, not borrowed memes)
- [ ] 404 page copy

---

## Phase 10 — Assets

### 10.1 Logos ✅
- [x] College logo — `acharya-logo-bw.png` (B&W, works on dark bg) → Navbar (larger/prominent), Footer
- [x] The Big O club logo — `tbo-logo.png` (B&W) → Navbar (smaller), Footer

### 10.2 Vector Art (available in `vector art/`)
- [x] **The Spider** (`The Spider.png`) → About section as the supporting visual / atmosphere illustration
- [x] **Crosshair** (`crosshair.png`) → OSINT domain panel icon, or decorative element near hero/Details section
- [x] **Crown** (`crown.jpg`) → Prizes section, above/beside the 1st place prize panel
- [x] **Exclamation** (`exclamation.jpg`) → Error states (404, admin gate) or Rules section accent
- [x] **Purple Squiggle Burst** (`purple-squiggle-burst.jpg`) → Corruption Violet themed elements (admin gate, 404, rejected states) — the glitch/interference visual

### 10.3 Still Needed
- [ ] 7 line-icons for domain panels (Lucide or custom — consistent stroke weight, don't mix families)
- [ ] Static/noise texture (tileable PNG or CSS-only noise filter — CSS-only preferred, lighter)
- [ ] QR code image for payment — leave empty placeholder space for now, fill in once UPI details are locked
- [ ] Invert/color-treat logos for dark background if needed (both are currently B&W on white)

---

## Phase 11 — Accessibility & Responsiveness

### 11.1 Color Contrast
- [x] Verify Signal Green `#4AFF91` on Void `#070A08` passes AA for large text/UI — computed: 15.16:1 (passes even normal-text AA, 4.5:1)
- [x] Verify Static Grey `#8FA398` on Void meets AA for body-sized text (bump lightness if not) — computed: 7.44:1, no adjustment needed
- [x] Contrast checked before ship, not assumed — computed via WCAG relative-luminance formula, not eyeballed: Signal White 18.99:1, Corruption Violet 5.08:1, both also pass

### 11.2 Keyboard Accessibility
- [x] Visible keyboard focus ring (Signal Green) on every interactive element
- [x] All interactive elements focusable and operable via keyboard
- [x] Focus ring visible inside `/admin` too

### 11.3 Semantic HTML
- [ ] Use appropriate HTML5 semantic elements throughout
- [ ] Single `<h1>` per page with proper heading hierarchy
- [ ] Unique, descriptive IDs on all interactive elements

### 11.4 Mobile-First Responsive Design
- [x] Domain panel grid: 4-col desktop → 2-col mobile
- [x] Countdown timer: 1×4 desktop → 2×2 mobile
- [x] Registration step-form footer: sticky on mobile
- [x] Registration form works cleanly on small screens
- [x] Dashboard works cleanly on small screens
- [x] Nav adapts for mobile

---

## Phase 12 — Deployment & Environment Config

### 12.1 Vercel Setup
- [ ] Connect GitHub repo to Vercel (already done per tech doc)
- [ ] Configure environment variables per environment (Development / Preview / Production):
  - [ ] `DATABASE_URL`
  - [ ] `BLOB_READ_WRITE_TOKEN`
  - [ ] `ADMIN_PASSWORD_HASH`
  - [ ] `SESSION_SECRET`
  - [ ] `NEXT_PUBLIC_EVENT_DATE`
- [ ] Set build command: `prisma generate && prisma migrate deploy && next build`
- [ ] Verify push-to-main deploys to production, PRs get preview URLs

### 12.2 robots.txt & SEO
- [ ] `Disallow: /admin` in robots.txt
- [ ] `/admin` excluded from sitemap
- [ ] Proper `<title>` tags on every page
- [ ] Meta descriptions on every page

---

## Phase 13 — Testing & QA

### 13.1 Registration Flow E2E
- [ ] Complete registration with all fields → verify team created with PENDING status
- [ ] Access code displayed on confirmation → navigates to correct dashboard
- [ ] Payment screenshot uploaded and stored correctly
- [ ] Honeypot rejects bot submissions

### 13.2 Admin Flow E2E
- [ ] Login with correct password → session cookie set, access granted
- [ ] Login with wrong password → themed intrusion screen shown
- [ ] Filter teams by status
- [ ] Confirm a team → status changes to CONFIRMED, dashboard reflects it
- [ ] Reject a team with reason → status changes, reason visible on dashboard
- [ ] Edit team/member details
- [ ] View payment screenshot full-size
- [ ] Sponsor inquiries listed

### 13.3 Dashboard
- [ ] Valid access code → shows correct team info and status
- [ ] Invalid access code → 404 or themed error

### 13.4 Sponsor Form
- [ ] Submit inquiry → record saved, success message shown
- [ ] Inquiry appears in admin dashboard

### 13.5 Mobile QA
- [ ] Landing page renders correctly on mobile
- [ ] Registration form usable on small screens
- [ ] Dashboard readable on mobile
- [ ] Sponsor page works on mobile
- [ ] Admin table scrollable/usable on mobile

### 13.6 Performance
- [ ] Heavy hero animation contained to top of landing page
- [ ] Rest of site stays lightweight
- [ ] Payment screenshot compression working client-side
- [ ] Admin table loads fast (thumbnails, not full-size images)

---

## Implementation Notes (read before assuming a checked item is 100%)

- **Admin login uses a Server Action** (`app/admin/login/actions.ts`), not the Route Handler the
  tech doc specified (`app/api/admin/login/route.ts`). Functionally equivalent — same bcrypt
  compare, same signed HTTP-only cookie — just consistent with how every other form on the site
  submits. Update the tech doc if you want the literal file to match, or leave it; this is a
  fine deviation either way.
- **No `app/admin/layout.tsx`** — `middleware.ts` alone gates every `/admin/*` route, which
  covers the same requirement without a separate layout file. Add one only if you need
  admin-specific chrome (a persistent header, etc.) beyond what each page already renders.
- **Schedule and Rules sections are placeholder/draft copy**, clearly marked as such in the code
  (`RulesList.tsx` even renders a visible "DRAFT — review before publishing" banner) — not
  invented content silently presented as final.
- **A real test suite now exists** (`tests/*.test.ts`, run via `npm test`) covering both Zod
  validation schemas — 19 passing tests. This is genuinely runnable and verified in-sandbox,
  unlike the Phase 13 E2E items below, which need a live database and can't be exercised here.

## Open Questions (Resolve Before Ship)

- [ ] Exact event start/end time on Nov 2 (schedule section + countdown precision)
- [ ] Registration fee: confirmed flat ₹300 per team, or per-head?
- [ ] Sponsorship tiers/perks (what sponsors actually get — needed for `/sponsor` copy)
- [ ] Whether difficulty is tiered within each domain (Beginner/Advanced) or flat
- [ ] Registration deadline / cutoff date
- [ ] Custom domain decision
- [ ] VPS provider for CTFd (Hetzner/DigitalOcean) — not urgent, separate track
- [ ] Whether to add Upstash rate limiting proactively or only if spam shows up
- [ ] Final UPI/QR details for payment
- [ ] Direct contact info for sponsor page (email/Instagram/WhatsApp)
