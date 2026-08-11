import "server-only";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from "@/lib/auth/session";

/**
 * Re-checks the admin session inside a Server Action, not just at the
 * middleware layer. Middleware covers page navigation; this covers the
 * action's own POST endpoint directly, in case it's ever called some
 * other way. Cheap, and the kind of thing not worth skipping.
 */
export async function requireAdminSession(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSession(token);
}
