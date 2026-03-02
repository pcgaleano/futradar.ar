import { query, queryOne } from '../pool';
import { STATUS_LIVE } from '@/lib/constants';
import type { FixtureDTO, FixtureMiniDTO, FixtureStatus } from '@/lib/dto/fixture';

interface FixtureRow {
  id: number; league_id: number; league_name_es: string; league_slug: string;
  season: number; round: string; date: string; kick_off: string | null;
  timestamp_utc: number; status: string; elapsed: number | null;
  home_id: number; home_name: string; home_slug: string; home_logo: string | null;
  away_id: number; away_name: string; away_slug: string; away_logo: string | null;
  goals_home: number | null; goals_away: number | null;
  score_ht_home: number | null; score_ht_away: number | null;
  venue_name: string | null;
}

function rowToDTO(r: FixtureRow): FixtureDTO {
  return {
    id: r.id, leagueId: r.league_id, leagueName: r.league_name_es, leagueSlug: r.league_slug,
    season: r.season, round: r.round, date: r.date,
    time: r.kick_off ? r.kick_off.slice(0, 5) : null,
    timestampUtc: r.timestamp_utc, status: r.status as FixtureStatus,
    statusShort: r.status, elapsed: r.elapsed,
    homeTeam: { id: r.home_id, name: r.home_name, nameEs: r.home_name, slug: r.home_slug, logoUrl: r.home_logo },
    awayTeam: { id: r.away_id, name: r.away_name, nameEs: r.away_name, slug: r.away_slug, logoUrl: r.away_logo },
    homeScore: r.goals_home, awayScore: r.goals_away,
    homeHT: r.score_ht_home, awayHT: r.score_ht_away,
    venue: r.venue_name,
  };
}

const BASE_SELECT = `
  SELECT
    f.id, f.league_id, l.name_es AS league_name_es, l.slug AS league_slug,
    f.season, f.round, f.date, f.kick_off, f.timestamp_utc, f.status, f.elapsed,
    ht.id AS home_id, ht.name_es AS home_name, ht.slug AS home_slug, ht.logo_url AS home_logo,
    at.id AS away_id, at.name_es AS away_name, at.slug AS away_slug, at.logo_url AS away_logo,
    f.goals_home, f.goals_away, f.score_ht_home, f.score_ht_away, f.venue_name
  FROM fixtures f
  JOIN teams   ht ON ht.id = f.home_team_id
  JOIN teams   at ON at.id = f.away_team_id
  JOIN leagues l  ON l.id  = f.league_id
`;

export async function getFixturesByDate(date: string): Promise<FixtureDTO[]> {
  const rows = await query<FixtureRow>(
    `${BASE_SELECT} WHERE f.date = ? ORDER BY f.timestamp_utc ASC`,
    [date]
  );
  return rows.map(rowToDTO);
}

export async function getLiveFixtures(): Promise<FixtureDTO[]> {
  const placeholders = STATUS_LIVE.map(() => '?').join(',');
  const rows = await query<FixtureRow>(
    `${BASE_SELECT} WHERE f.status IN (${placeholders}) ORDER BY f.timestamp_utc ASC`,
    STATUS_LIVE
  );
  return rows.map(rowToDTO);
}

export async function getFixtureById(id: number): Promise<FixtureDTO | null> {
  const row = await queryOne<FixtureRow>(
    `${BASE_SELECT} WHERE f.id = ?`,
    [id]
  );
  return row ? rowToDTO(row) : null;
}

export async function getFixturesByLeague(
  leagueId: number,
  season: number,
  limit = 50
): Promise<FixtureDTO[]> {
  const rows = await query<FixtureRow>(
    `${BASE_SELECT} WHERE f.league_id = ? AND f.season = ? ORDER BY f.timestamp_utc ASC LIMIT ?`,
    [leagueId, season, limit]
  );
  return rows.map(rowToDTO);
}

export async function getFixturesByRound(
  leagueId: number,
  season: number,
  round: string
): Promise<FixtureDTO[]> {
  const rows = await query<FixtureRow>(
    `${BASE_SELECT} WHERE f.league_id = ? AND f.season = ? AND f.round = ? ORDER BY f.timestamp_utc ASC`,
    [leagueId, season, round]
  );
  return rows.map(rowToDTO);
}

export async function getFixturesByTeam(
  teamId: number,
  season: number,
  limit = 30
): Promise<FixtureDTO[]> {
  const rows = await query<FixtureRow>(
    `${BASE_SELECT}
     WHERE (f.home_team_id = ? OR f.away_team_id = ?)
       AND f.season = ?
     ORDER BY f.timestamp_utc DESC
     LIMIT ?`,
    [teamId, teamId, season, limit]
  );
  return rows.map(rowToDTO);
}

export async function getNextFixtureByTeam(teamId: number): Promise<FixtureMiniDTO | null> {
  const row = await queryOne<FixtureRow>(
    `${BASE_SELECT}
     WHERE (f.home_team_id = ? OR f.away_team_id = ?)
       AND f.status = 'NS'
       AND f.timestamp_utc >= UNIX_TIMESTAMP()
     ORDER BY f.timestamp_utc ASC
     LIMIT 1`,
    [teamId, teamId]
  );
  if (!row) return null;
  const dto = rowToDTO(row);
  return {
    id: dto.id, date: dto.date, time: dto.time, status: dto.status, elapsed: dto.elapsed,
    homeTeam: dto.homeTeam, awayTeam: dto.awayTeam,
    homeScore: dto.homeScore, awayScore: dto.awayScore,
  };
}

export async function getH2HFixtures(
  teamIdA: number,
  teamIdB: number,
  limit = 10
): Promise<FixtureDTO[]> {
  const rows = await query<FixtureRow>(
    `${BASE_SELECT}
     WHERE (
       (f.home_team_id = ? AND f.away_team_id = ?) OR
       (f.home_team_id = ? AND f.away_team_id = ?)
     )
     ORDER BY f.timestamp_utc DESC
     LIMIT ?`,
    [teamIdA, teamIdB, teamIdB, teamIdA, limit]
  );
  return rows.map(rowToDTO);
}

export async function getRecentResults(days = 7): Promise<FixtureDTO[]> {
  const rows = await query<FixtureRow>(
    `${BASE_SELECT}
     WHERE f.status IN ('FT','AET','PEN')
       AND f.date >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
     ORDER BY f.timestamp_utc DESC`,
    [days]
  );
  return rows.map(rowToDTO);
}

export async function getFixturesWeekByLeague(
  leagueId: number,
  season: number
): Promise<FixtureDTO[]> {
  const rows = await query<FixtureRow>(
    `${BASE_SELECT}
     WHERE f.league_id = ? AND f.season = ?
       AND f.date BETWEEN DATE_SUB(CURDATE(), INTERVAL 7 DAY) AND DATE_ADD(CURDATE(), INTERVAL 14 DAY)
     ORDER BY f.timestamp_utc ASC
     LIMIT 60`,
    [leagueId, season]
  );
  return rows.map(rowToDTO);
}
