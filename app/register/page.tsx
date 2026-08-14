import type { Metadata } from "next";
import { RegisterWizard } from "@/components/register/RegisterWizard";

export const metadata: Metadata = {
  title: "Register — Dead Drop CTF",
  description: "Register your team for Dead Drop CTF — 2 Nov 2026, Acharya campus. Teams of 2-3 members.",
};

export default function RegisterPage() {
  return <RegisterWizard />;
}
