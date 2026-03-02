/**
 * Triggers Next.js on-demand ISR revalidation via internal API route.
 * Called by jobs after updating data.
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const SECRET = process.env.REVALIDATE_SECRET!;

export async function revalidatePaths(paths: string[]): Promise<void> {
  for (const path of paths) {
    try {
      await fetch(
        `${SITE_URL}/api/revalidate?secret=${SECRET}&path=${encodeURIComponent(path)}`,
        { method: 'POST', cache: 'no-store' }
      );
    } catch (err) {
      console.warn(`[revalidate] Failed to revalidate ${path}:`, err);
    }
  }
}
