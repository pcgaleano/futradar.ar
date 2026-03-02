import type { ApiResponse } from './types';

const API_BASE = process.env.API_FOOTBALL_BASE || 'https://v3.football.api-sports.io';
const API_KEY = process.env.API_FOOTBALL_KEY!;

/** Simple delay utility */
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Last request timestamp for rate limiting (1 req/sec minimum gap) */
let lastRequestAt = 0;

/**
 * Fetches data from API-Football v3.
 * - Enforces 1 req/second minimum gap to avoid rate limit errors.
 * - Retries once on 429 (rate limited) with 5s delay.
 * - Throws on API errors.
 */
export async function apiFetch<T>(
  endpoint: string,
  params: Record<string, string | number> = {},
  retries = 1
): Promise<ApiResponse<T>> {
  // Rate limit: ensure at least 1100ms between requests
  const now = Date.now();
  const gap = now - lastRequestAt;
  if (gap < 1100) {
    await sleep(1100 - gap);
  }
  lastRequestAt = Date.now();

  const url = new URL(`${API_BASE}/${endpoint}`);
  for (const [key, val] of Object.entries(params)) {
    url.searchParams.set(key, String(val));
  }

  let res: Response;
  try {
    res = await fetch(url.toString(), {
      headers: { 'x-apisports-key': API_KEY },
      cache: 'no-store',
    });
  } catch (err) {
    throw new Error(`API-Football network error on ${endpoint}: ${err}`);
  }

  if (res.status === 429 && retries > 0) {
    console.warn(`[api-football] Rate limited on ${endpoint}, retrying in 5s...`);
    await sleep(5000);
    return apiFetch<T>(endpoint, params, retries - 1);
  }

  if (!res.ok) {
    throw new Error(`API-Football HTTP ${res.status} on ${endpoint}: ${await res.text()}`);
  }

  const data = (await res.json()) as ApiResponse<T>;

  if (data.errors && !Array.isArray(data.errors) && Object.keys(data.errors).length > 0) {
    throw new Error(`API-Football error on ${endpoint}: ${JSON.stringify(data.errors)}`);
  }

  return data;
}
