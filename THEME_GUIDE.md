# Dead Drop CTF — Complete Design System & Theme Guide

> **Source of Truth**: Visual design language, color tokens, typography, CRT effects, component specifications, and UX guidelines for the Dead Drop CTF web application.

---

## 1. Design Philosophy & Aesthetic Identity

Dead Drop CTF is styled with a **hardened cyberpunk terminal / Unix CLI** aesthetic. The design is built to feel like an authentic underground hacker interface without sacrificing modern usability, accessibility, or mobile responsiveness.

### Core Principles
- **Monospace First**: Monospace fonts (`JetBrains Mono`) drive all headers, body copy, metadata, and buttons.
- **Phosphor Terminal Accents**: Signal green (`#34e178` / OKLCH) serves as the primary terminal display phosphor, paired with corruption violet (`#a855f7`) for secondary accents.
- **CRT Monitor Atmosphere**: Hardware-accelerated scanline overlays, subtle CRT flicker, and radial vignette give the viewport a retro terminal glass look.
- **CLI Commands as Navigation**: Interactive elements use executable CLI syntax (`./register`, `./status`, `$ countdown --target=event`, `SYSTEM_ONLINE // PROTOCOL_READY`).
- **Vector-First ASCII Graphics**: Hero title banners are rendered as mathematical SVG vectors to guarantee 100% pixel-perfect crispness across all screen sizes and mobile operating systems.

---

## 2. Color Palette & Tokens

The color system is built on **OKLCH** color spaces in Tailwind CSS v4 with legacy variable fallbacks.

| Token Name | OKLCH Value | Approximate Hex | Role & Usage |
| :--- | :--- | :--- | :--- |
| **`--color-void`** / `--bg-dark` | `oklch(0.1 0.09 151)` | `#050505` | Deep black background / canvas base |
| **`--color-bg`** | `oklch(0.15 0.09 151)` | `#0a0a0a` | Elevated card & terminal panel surfaces |
| **`--color-bg-light`** | `oklch(0.2 0.09 151)` | `#111111` | Footer, secondary boxes, active inputs |
| **`--color-signal-green`** | `oklch(0.76 0.18 151)` | `#34e178` | Primary phosphor green: titles, active states, status confirmed |
| **`--color-corruption-violet`** | `oklch(65.848% 0.16787 30.017)` | `#c084fc` | Secondary accent: primary CTAs, subheaders, category tags |
| **`--color-static-grey`** | `oklch(67.474% 0.20113 145.745)` | `#9ca3af` | Monospace body copy, metadata, borders, inactive states |
| **`--color-signal-white`** | `oklch(0.96 0.1 151)` | `#f3f4f6` | High-contrast headings and emphasized team text |
| **`--color-alert-red`** | `oklch(0.7 0.18 30)` | `#ef4444` | Errors, 404 targets, status rejected, map pin icons |

### Utility Classes
```css
/* Text Colors */
.text-signal-green       /* Primary Green */
.text-corruption-violet  /* Secondary Violet */
.text-static-grey        /* Muted Grey */
.text-signal-white       /* High-contrast White */
.text-alert-red          /* Warning / Error Red */

/* Border Colors */
.border-static-grey/20   /* Subtle terminal borders */
.border-static-grey/40   /* Standard container borders */
.border-signal-green/40  /* Active / Phosphor highlighted borders */
.border-corruption-violet/* Primary CTA borders */

/* Backgrounds */
.bg-void                 /* Deep canvas (#050505) */
.bg-[#0a0a0a]            /* Terminal window panels */
.bg-[#111111]            /* Secondary modules & footer */
```

---

## 3. Typography & Font System

All typography uses **`JetBrains Mono`** as the primary font family with system monospace fallbacks.

### Font Stacks
```css
--font-display: "JetBrains Mono", ui-monospace, "Space Mono", Menlo, monospace;
--font-body:    "JetBrains Mono", ui-monospace, "Space Mono", Menlo, monospace;
--font-data:    "JetBrains Mono", ui-monospace, Menlo, monospace;
```

### Font Loading
Linked directly in `app/layout.tsx`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&display=swap" rel="stylesheet" />
```

### Type Scale
| Token | REM Size | PX Equivalent | Typical Usage |
| :--- | :--- | :--- | :--- |
| `text-[10px]` / `text-xs` | `0.625rem` / `0.75rem` | 10px / 12px | Terminal status pills, metadata labels, unit subtitles |
| `text-sm` | `0.875rem` | 14px | Body copy, rule descriptions, table rows, button labels |
| `text-base` | `1.000rem` | 16px | Standard text |
| `text-lg` / `text-xl` | `1.125rem` / `1.25rem` | 18px / 20px | Section headers, status access codes, card titles |
| `text-2xl` / `text-3xl` | `1.500rem` / `1.875rem` | 24px / 30px | Countdown timer numbers, primary modal headers |

---

## 4. CRT Atmosphere & Visual Overlays

The entire viewport is overlaid with non-blocking CSS effects to simulate a curved CRT terminal screen:

### 1. Scanlines (`body::after`)
- Repeating linear gradient creating horizontal raster lines.
- `pointer-events: none` ensures all buttons/inputs remain fully interactive.
- Keyframe `crt-flicker` introduces subtle 8-second realistic phosphor brightness fluctuation.

```css
body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 2px,
    rgba(0, 0, 0, 0.15) 2px,
    rgba(0, 0, 0, 0.15) 3px
  );
  animation: crt-flicker 8s infinite linear;
}
```

### 2. Radial Vignette (`body::before`)
- Darkened viewport edges (`rgba(0, 0, 0, 0.45)`) simulating physical monitor curvature.

```css
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 9998;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 60%, rgba(0, 0, 0, 0.45) 100%);
}
```

### 3. Reduced Motion Support
Respects user accessibility preferences (`prefers-reduced-motion: reduce`) by disabling scanline animations automatically.

---

## 5. UI Components & Design Patterns

### 1. Vector ASCII Title Banners
Instead of plain text `<pre>` tags that glitch on mobile fonts, title banners are rendered as exact SVG vector paths:
- **Mobile (`<MobileAsciiBanner />`)**: Two stacked lines (`DEAD DROP` + centered `CTF`), rendered on `< 640px` screens.
- **Desktop (`<DesktopAsciiBanner />`)**: Single horizontal line (`DEAD DROP CTF`), rendered on `≥ 640px` screens.
- **Styling**: `text-signal-green` with `drop-shadow-[0_0_8px_rgba(74,222,128,0.25)]` for an authentic CRT phosphor bloom.

### 2. Terminal Window Container (`TerminalWindow.tsx`)
A retro Unix terminal box with top title bar:
```tsx
<div className="border border-static-grey/30 bg-[#0a0a0a]">
  <div className="flex items-center justify-between border-b border-static-grey/20 px-4 py-2 text-xs font-mono text-static-grey/70">
    <span className="flex items-center gap-2 text-signal-green">
      <Terminal size={14} />
      <span>$ title_here</span>
    </span>
    <span className="text-[10px] text-corruption-violet">[TAG]</span>
  </div>
  <div className="p-5">{children}</div>
</div>
```

### 3. Action Buttons & CTAs
Buttons use a strict 2px border radius (`rounded-[2px]`) with hacker command naming:

- **Primary CTA (`./register`)**:
  ```tsx
  className="inline-flex items-center gap-2 border border-corruption-violet bg-corruption-violet px-6 py-3 text-sm font-bold text-void hover:bg-transparent hover:text-corruption-violet transition-colors"
  ```
- **Secondary CTA (`./status`)**:
  ```tsx
  className="border border-static-grey/40 bg-[#0a0a0a] px-6 py-3 text-sm font-semibold text-static-grey hover:border-signal-green hover:text-signal-green transition-colors"
  ```
- **Navigation Action (`← home` / `← Back`)**:
  ```tsx
  className="border border-static-grey/40 px-5 py-2.5 text-sm text-static-grey hover:text-signal-white transition-colors"
  ```

### 4. Countdown Timer (`CountdownTimer.tsx`)
- 4-column responsive grid on all viewports (`grid-cols-4 gap-2 sm:gap-3`).
- Compact padding for mobile (`p-2 sm:p-4`).
- Numbers formatted with `tabular-nums` in phosphor green (`text-lg sm:text-3xl font-bold text-signal-green`).
- Monospace unit labels (`DAYS`, `HRS`, `MIN`, `SEC`) in muted static grey.

### 5. Status Badges (`StatusBadge.tsx`)
Team registration statuses formatted as terminal status badges:
- `CONFIRMED`: `border-signal-green/40 bg-signal-green/10 text-signal-green` (Green phosphor)
- `PENDING`: `border-warning/40 bg-warning/10 text-warning` (Amber/Yellow)
- `WAITLISTED`: `border-corruption-violet/40 bg-corruption-violet/10 text-corruption-violet` (Violet)
- `REJECTED`: `border-alert-red/40 bg-alert-red/10 text-alert-red` (Alert Red)

---

## 6. Layout & Page Structure

1. **Header & Navigation (`NavBar.tsx` & `MobileNav.tsx`)**:
   - Left brand terminal prompt: `tbo@deaddrop:~$ █`
   - Navigation links: `./home`, `./about`, `./details`, `./status`, `./register`
   - Sticky top positioning with backdrop blur (`backdrop-blur-md bg-void/90`).
   - Section anchors configured with `scroll-mt-16` to prevent sticky navbar overlap.

2. **Hero Section (`Hero.tsx`)**:
   - Single-column centered layout (`max-w-4xl mx-auto text-center`).
   - Top status pill: `SYSTEM_ONLINE // PROTOCOL_READY` with pulsing green dot.
   - Vector ASCII banner.
   - Organization subtitle: `ACHARYA INSTITUTES // TECH HABBA '26 // THE BIG O`.
   - Centered countdown terminal window (`max-w-md lg:max-w-2xl md:max-w-xl`).
   - Centered CTA buttons.

3. **Content Sections**:
   - `About`: Clean monospace overview of Dead Drop CTF, Tech Habba 2026, and The Big O.
   - `Event Details / Schedule`: Domain grid (Web, Pwn, Rev, Forensics, Crypto, OSINT, Misc) and key event specs.
   - `Bounty / Prizes`: Tiered cash pool breakdown (1st: ₹8,000, 2nd: ₹5,000, 3rd: ₹3,000) or TBA mode.
   - `Rules Policy`: Terminal list with `#` comments.

4. **Footer (`Footer.tsx`)**:
   - Institutional branding (Acharya Institute of Technology + The Big O logos).
   - Navigation links with `>` prompt prefixes.
   - Contact links (Email, Instagram, Google Maps venue location).

---

## 7. Metadata & OpenGraph Standards

Global metadata configured in `app/layout.tsx` for clean Discord, WhatsApp, Telegram, and Twitter/X previews:

```ts
export const metadata: Metadata = {
  title: {
    default: "Dead Drop CTF - Acharya Institute of Technology",
    template: "%s | Dead Drop CTF",
  },
  description:
    "Dead Drop CTF - An intercollege, jeopardy-style CTF hosted by The Big O at Acharya Institute of Technology as part of Tech Habba 2026.",
  openGraph: {
    title: "Dead Drop CTF - Acharya Institute of Technology",
    description:
      "An intercollege, jeopardy-style CTF hosted by The Big O at Acharya Institute of Technology as part of Tech Habba 2026.",
    type: "website",
    siteName: "Dead Drop CTF",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dead Drop CTF - Acharya Institute of Technology",
    description:
      "An intercollege, jeopardy-style CTF hosted by The Big O at Acharya Institute of Technology as part of Tech Habba 2026.",
  },
};
```
