/**
 * Converts a string to a URL-safe slug.
 * "Boca Juniors" → "boca-juniors"
 * "Atlético Tucumán" → "atletico-tucuman"
 */
export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9\s-]/g, '')    // remove special chars
    .trim()
    .replace(/\s+/g, '-')            // spaces → hyphens
    .replace(/-+/g, '-');            // dedupe hyphens
}

/**
 * Fixture slug for /partido/[id]
 * Uses numeric ID as primary key (stable, SEO-friendly)
 */
export function fixtureSlug(id: number, homeSlug: string, awaySlug: string): string {
  return `${id}-${homeSlug}-vs-${awaySlug}`;
}

/**
 * H2H slug — alphabetical to make it deterministic regardless of home/away
 * "river-plate" vs "boca-juniors" → "boca-juniors-vs-river-plate"
 */
export function h2hSlug(slugA: string, slugB: string): string {
  const [first, second] = [slugA, slugB].sort();
  return `${first}-vs-${second}`;
}

/**
 * Extract numeric fixture ID from a fixture slug
 * "12345-boca-juniors-vs-river-plate" → 12345
 */
export function fixtureIdFromSlug(slug: string): number {
  const id = parseInt(slug.split('-')[0], 10);
  if (isNaN(id)) throw new Error(`Invalid fixture slug: ${slug}`);
  return id;
}
