import { SignJWT, jwtVerify } from "jose";

const secret = () => {
  const raw = process.env.SESSION_SECRET;
  if (!raw) {
    throw new Error("SESSION_SECRET is not set");
  }
  return new TextEncoder().encode(raw);
};

export const ADMIN_SESSION_COOKIE = "dead_drop_admin_session";

/** Creates a signed session token for the admin cookie. Expires in 12h —
 * long enough to cover a working session, short enough that a stale
 * cookie doesn't linger for weeks. */
export async function signAdminSession(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(secret());
}

/** Verifies the admin session cookie. Returns true only for a valid,
 * unexpired, correctly-signed token — used by middleware.ts on every
 * /admin/* request. */
export async function verifyAdminSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === "admin";
  } catch {
    return false;
  }
}
