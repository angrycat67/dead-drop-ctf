import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

// No <meta name="robots"> needed beyond what robots.txt already does
// (Disallow: /admin covers this route too, it's a prefix match).
export const metadata: Metadata = {
  title: "···",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
