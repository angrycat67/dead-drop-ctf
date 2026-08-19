"use client";

import { useRouter } from "next/navigation";
import { adminLogout } from "@/app/admin/login/actions";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await adminLogout();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="border border-static-grey/40 px-3 py-1.5 font-[var(--font-data)] text-xs text-static-grey hover:border-corruption-violet hover:text-corruption-violet transition-colors"
    >
      ./logout
    </button>
  );
}
