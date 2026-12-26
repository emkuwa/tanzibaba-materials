import crypto from 'node:crypto';
import type { NextRequest } from 'next/server';

const buckets = new Map<string, Map<string, number[]>>();

export function getClientIp(request: NextRequest | Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown'
  );
}

export function isRateLimited(
  bucketName: string,
  request: NextRequest | Request,
  maxRequests: number,
  windowMs: number
): boolean {
  let bucket = buckets.get(bucketName);
  if (!bucket) {
    bucket = new Map<string, number[]>();
    buckets.set(bucketName, bucket);
  }
  const ip = getClientIp(request);
  const now = Date.now();
  const recent = (bucket.get(ip) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequests) {
    bucket.set(ip, recent);
    return true;
  }
  recent.push(now);
  bucket.set(ip, recent);

  if (bucket.size > 2000) {
    for (const [key, timestamps] of bucket) {
      if (timestamps.every((ts) => now - ts >= windowMs)) {
        bucket.delete(key);
      }
    }
  }
  return false;
}

export function isValidAdminSecret(
  provided: string | null | undefined,
  envVarName: string
): boolean {
  const expected = process.env[envVarName]?.trim();
  if (!expected || expected.length < 16 || !provided) {
    return false;
  }
  const a = Buffer.from(provided.trim());
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}
