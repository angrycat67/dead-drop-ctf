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
      className="font-[var(--font-data)] text-xs text-static-grey hover:text-corruption-violet"
    >
      LOG OUT
    </button>
  );
}
