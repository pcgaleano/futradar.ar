import { query } from '../pool';
import type { FixtureEventDTO, FixtureStatDTO, FixtureLineupDTO, LineupPlayerDTO } from '@/lib/dto/event';

interface EventRow {
  id: number;
  fixture_id: number;
  team_id: number;
  team_name_es: string;
  team_slug: string;
  player_id: number | null;
  player_name: string | null;
  assist_id: number | null;
  assist_name: string | null;
  minute: number;
  extra_minute: number | null;
  type: string;
  detail: string;
  comments: string | null;
}

interface StatRow {
  team_id: number;
  type: string;
  value: string | null;
}

interface LineupHeaderRow {
  lineup_id: number;
  team_id: number;
  team_name_es: string;
  formation: string | null;
}

interface LineupPlayerRow {
  lineup_id: number;
  player_id: number | null;
  player_name: string;
  number: number | null;
  position: string | null;
  grid: string | null;
  is_substitute: number;
}

export async function getFixtureEvents(fixtureId: number): Promise<FixtureEventDTO[]> {
  const rows = await query<EventRow>(
    `SELECT
       fe.id, fe.fixture_id, fe.team_id,
       t.name_es  AS team_name_es, t.slug     AS team_slug,
       fe.player_id,
       p.name     AS player_name,
       fe.assist_player_id AS assist_id,
       ap.name    AS assist_name,
       fe.minute, fe.extra_minute, fe.type, fe.detail, fe.comments
     FROM fixture_events fe
     JOIN teams   t  ON t.id  = fe.team_id
     LEFT JOIN players p  ON p.id  = fe.player_id
     LEFT JOIN players ap ON ap.id = fe.assist_player_id
     WHERE fe.fixture_id = ?
     ORDER BY fe.minute ASC, fe.extra_minute ASC`,
    [fixtureId]
  );
  return rows.map((r): FixtureEventDTO => ({
    id: r.id,
    fixtureId: r.fixture_id,
    teamId: r.team_id,
    teamName: r.team_name_es,
    teamSlug: r.team_slug,
    playerId: r.player_id,
    playerName: r.player_name,
    assistId: r.assist_id,
    assistName: r.assist_name,
    elapsed: r.minute,
    elapsedExtra: r.extra_minute,
    type: r.type as FixtureEventDTO['type'],
    detail: r.detail,
    comments: r.comments,
  }));
}

export async function getFixtureStats(fixtureId: number): Promise<FixtureStatDTO[]> {
  const rows = await query<StatRow>(
    `SELECT team_id, stat_type AS type, stat_value AS value
     FROM fixture_statistics
     WHERE fixture_id = ?
     ORDER BY team_id ASC`,
    [fixtureId]
  );
  return rows.map((r): FixtureStatDTO => ({
    teamId: r.team_id,
    type: r.type,
    value: r.value,
  }));
}

export async function getFixtureLineups(fixtureId: number): Promise<FixtureLineupDTO[]> {
  const headers = await query<LineupHeaderRow>(
    `SELECT fl.id AS lineup_id, fl.team_id, t.name_es AS team_name_es, fl.formation
     FROM fixture_lineups fl
     JOIN teams t ON t.id = fl.team_id
     WHERE fl.fixture_id = ?
     ORDER BY fl.id ASC`,
    [fixtureId]
  );
  if (headers.length === 0) return [];

  const lineupIds = headers.map((h) => h.lineup_id);
  const placeholders = lineupIds.map(() => '?').join(',');

  const players = await query<LineupPlayerRow>(
    `SELECT flp.lineup_id, flp.player_id, flp.player_name,
            flp.number, flp.position, flp.grid, flp.is_substitute
     FROM fixture_lineup_players flp
     WHERE flp.lineup_id IN (${placeholders})
     ORDER BY flp.is_substitute ASC, flp.grid ASC, flp.number ASC`,
    lineupIds
  );

  return headers.map((h): FixtureLineupDTO => ({
    teamId: h.team_id,
    teamName: h.team_name_es,
    formation: h.formation,
    players: players
      .filter((p) => p.lineup_id === h.lineup_id)
      .map((p): LineupPlayerDTO => ({
        playerId: p.player_id ?? 0,
        playerName: p.player_name,
        number: p.number ?? 0,
        pos: p.position,
        grid: p.grid,
        isSubstitute: Boolean(p.is_substitute),
      })),
  }));
}
