/**
 * Simple in-memory rate limiter
 * Tracks requests by IP address
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();

/**
 * Check if request should be rate limited
 * @param identifier - Usually IP address
 * @param limit - Max requests allowed
 * @param windowMs - Time window in milliseconds
 * @returns true if rate limit exceeded
 */
export function isRateLimited(
  identifier: string,
  limit: number = 5,
  windowMs: number = 60000 // 1 minute
): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);

  if (!entry || now > entry.resetTime) {
    // First request or window expired
    rateLimitMap.set(identifier, {
      count: 1,
      resetTime: now + windowMs
    });
    return false;
  }

  if (entry.count >= limit) {
    // Rate limit exceeded
    return true;
  }

  // Increment count
  entry.count++;
  return false;
}

/**
 * Get remaining requests for identifier
 */
export function getRemainingRequests(
  identifier: string,
  limit: number = 5
): number {
  const entry = rateLimitMap.get(identifier);
  if (!entry) return limit;
  
  const remaining = limit - entry.count;
  return Math.max(0, remaining);
}

/**
 * Get time until rate limit resets (in seconds)
 */
export function getResetTime(identifier: string): number {
  const entry = rateLimitMap.get(identifier);
  if (!entry) return 0;
  
  const now = Date.now();
  const resetIn = Math.max(0, entry.resetTime - now);
  return Math.ceil(resetIn / 1000);
}

/**
 * Clean up expired entries (run periodically)
 */
export function cleanupRateLimits(): void {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap.entries()) {
    if (now > entry.resetTime) {
      rateLimitMap.delete(key);
    }
  }
}

// Clean up every 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupRateLimits, 5 * 60 * 1000);
}
