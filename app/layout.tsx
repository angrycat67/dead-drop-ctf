import type { Metadata } from "next";
import "./globals.css";

// NOTE: swap this for next/font/google(JetBrains Mono, Instrument Sans) in
// an environment with access to Google Fonts — this sandbox couldn't reach
// fonts.googleapis.com, so globals.css falls back to system font stacks
// for now. The @font-display / @font-body tokens are already wired up in
// globals.css; loading the real fonts is a drop-in swap, not a redesign.

export const metadata: Metadata = {
  title: "Dead Drop CTF — 2 Nov 2026, Acharya Campus",
  description:
    "Dead Drop CTF — an intercollege, jeopardy-style CTF hosted by The Big O at Acharya campus. 10-12 hours across 7 domains.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
