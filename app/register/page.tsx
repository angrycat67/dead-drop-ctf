import type { Metadata } from "next";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";
import { RegisterContent } from "@/components/register/RegisterContent";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Register your team for Dead Drop CTF at Acharya Institute of Technology. Teams of 2-3 members.",
};

export default function RegisterPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <RegisterContent />
      </main>
      <Footer />
    </>
  );
}
