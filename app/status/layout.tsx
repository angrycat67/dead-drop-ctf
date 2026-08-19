import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Team Status",
  description: "Check your team registration status for Dead Drop CTF.",
};

export default function StatusLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <NavBar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
    </>
  );
}
