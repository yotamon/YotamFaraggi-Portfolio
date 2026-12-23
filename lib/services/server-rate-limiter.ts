import 'server-only';
import { createHash } from 'node:crypto';

/**
 * Standalone in-memory rate limiter.
 *
 * The CartShift original stored counters in Firestore (Firebase Admin).
 * The independent portfolio must not depend on agency infrastructure, so
 * this keeps the exact same interface with a best-effort per-instance
 * counter (the same approach the CV render route already used). Limits
 * reset on cold start and are per serverless instance; that is acceptable
 * for the ALIVE abuse-protection use case and is documented in
 * docs/ARCHITECTURE.md.
 */
export interface ServerRateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

interface Entry {
  count: number;
  windowStart: number;
}

const entries = new Map<string, Entry>();
const MAX_ENTRIES = 5000;

export async function checkServerRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): Promise<ServerRateLimitResult> {
  const now = Date.now();
  const id = createHash('sha256').update(key).digest('hex');
  const existing = entries.get(id);

  if (!existing || existing.windowStart + windowMs <= now) {
    if (entries.size >= MAX_ENTRIES) {
      for (const [entryKey, entry] of entries) {
        if (entry.windowStart + windowMs <= now) entries.delete(entryKey);
      }
    }
    entries.set(id, { count: 1, windowStart: now });
    return { allowed: true, remaining: maxRequests - 1, resetAt: now + windowMs };
  }

  const resetAt = existing.windowStart + windowMs;
  if (existing.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt };
  }

  existing.count += 1;
  return { allowed: true, remaining: maxRequests - existing.count, resetAt };
}
