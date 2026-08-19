import type { ReactNode } from "react";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";

export default function DashboardLayout({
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
