import type { Metadata } from "next";
import "./globals.css";

// NOTE: swap this for next/font/google(JetBrains Mono, Instrument Sans) in
// an environment with access to Google Fonts — this sandbox couldn't reach
// fonts.googleapis.com, so globals.css falls back to system font stacks
// for now. The @font-display / @font-body tokens are already wired up in
// globals.css; loading the real fonts is a drop-in swap, not a redesign.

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
