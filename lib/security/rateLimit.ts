import "server-only";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";

export interface RateLimitResult {
  allowed: boolean;
  /** Only present when allowed is false. */
  retryAfterSeconds?: number;
}

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Create a new redis instance
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || "",
  token: process.env.UPSTASH_REDIS_REST_TOKEN || "",
});

// Cache ratelimit instances so we don't re-instantiate them constantly,
// since different endpoints might pass different maxAttempts/windowMs combinations.
const limiters = new Map<string, Ratelimit>();

// A global in-memory cache to prevent hitting Redis when an IP is already known
// to be rate-limited. This protects the Upstash free tier from being drained
// during a brute-force attack. It clears automatically when the window resets.
const ephemeralCache = new Map();

/**
 * An Upstash Redis-backed sliding-window limiter, keyed by an arbitrary string
 * (e.g. "admin-login:<ip>"). This provides atomic INCR operations that are
 * safe under heavy concurrent load and entirely offloads the throttling work
 * from our main Neon Postgres database.
 *
 * Every call that returns `allowed: true` also records the attempt —
 * callers don't need a separate "record this attempt" step.
 */
export async function checkRateLimit(
  key: string,
  maxAttempts: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const windowString = `${Math.floor(windowMs / 1000)} s` as any;
  const limiterKey = `${maxAttempts}-${windowString}`;
  
  let ratelimit = limiters.get(limiterKey);
  if (!ratelimit) {
    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(maxAttempts, windowString),
      ephemeralCache,
    });
    limiters.set(limiterKey, ratelimit);
  }

  const result = await ratelimit.limit(key);

  if (!result.success) {
    const retryAfterMs = result.reset - Date.now();
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)),
    };
  }

  return { allowed: true };
}
/**
 * Best-effort client IP from the headers Vercel's proxy sets. Not
 * cryptographically trustworthy (headers can be spoofed by a client
 * connecting directly to something other than Vercel's edge), but that's
 * true of IP-based rate limiting in general — it's a throttle, not an
 * identity check.
 */
export async function getClientIp(): Promise<string> {
  const h = await headers();
  const forwardedFor = h.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = h.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}
