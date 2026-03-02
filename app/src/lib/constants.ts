// League IDs (API-Football)
export const LEAGUE = {
  LP: 128,         // Liga Profesional Argentina
  PN: 129,         // Primera Nacional
  CA: 130,         // Copa Argentina
  TROFEO: 517,     // Trofeo de Campeones
  MUNDIAL: 1,      // FIFA World Cup
} as const;

export type LeagueId = (typeof LEAGUE)[keyof typeof LEAGUE];

// League metadata
export const LEAGUE_META: Record<number, {
  name: string;
  slug: string;
  type: 'league' | 'cup';
}> = {
  [LEAGUE.LP]: { name: 'Liga Profesional Argentina', slug: 'liga-profesional', type: 'league' },
  [LEAGUE.PN]: { name: 'Primera Nacional', slug: 'primera-nacional', type: 'league' },
  [LEAGUE.CA]: { name: 'Copa Argentina', slug: 'copa-argentina', type: 'cup' },
  [LEAGUE.TROFEO]: { name: 'Trofeo de Campeones', slug: 'trofeo-de-campeones', type: 'cup' },
  [LEAGUE.MUNDIAL]: { name: 'Mundial 2026', slug: 'mundial-2026', type: 'cup' },
};

// Current season
export const CURRENT_SEASON = 2026;
export const BACKFILL_FROM_SEASON = 2020;

// ISR revalidation times (seconds)
export const REVALIDATE = {
  LIVE: 60,           // 1 min — en vivo, hoy
  STANDINGS: 1800,    // 30 min — tablas
  FIXTURE: 3600,      // 1 h — fixtures semanales
  TEAM: 3600,         // 1 h — páginas de equipo
  MATCH: 60,          // 1 min — partido individual (puede estar en vivo)
  STATIC: 86400,      // 24 h — equipos, fuentes, metodología
} as const;

// Fixture status codes
export const STATUS_LIVE = ['1H', '2H', 'ET', 'P', 'HT', 'BT', 'LIVE'];
export const STATUS_FINISHED = ['FT', 'AET', 'PEN'];
export const STATUS_SCHEDULED = ['NS', 'TBD'];
export const STATUS_POSTPONED = ['PST', 'CANC', 'ABD', 'SUSP', 'INT', 'WO'];
