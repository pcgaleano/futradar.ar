import { query, queryOne } from '../pool';
import type { TopScorerDTO, PlayerDTO } from '@/lib/dto/player';

interface TopScorerRow {
  rank: number; player_id: number; player_name: string; player_photo: string | null;
  team_id: number; team_name_es: string; team_slug: string; team_logo: string | null;
  goals: number; penalties: number; assists: number; games_played: number;
}

interface PlayerRow {
  id: number; name: string; first_name: string | null; last_name: string | null;
  photo_url: string | null; birth_date: string | null; nationality: string | null;
  position: string | null; team_id: number | null; team_name: string | null; team_slug: string | null;
}

export async function getTopScorers(leagueId: number, season: number, limit = 20): Promise<TopScorerDTO[]> {
  const rows = await query<TopScorerRow>(
    `SELECT ts.rank, ts.player_id,
            p.name AS player_name, p.photo_url AS player_photo,
            t.id AS team_id, t.name_es AS team_name_es, t.slug AS team_slug, t.logo_url AS team_logo,
            ts.goals, ts.penalties, ts.assists, ts.games_played
     FROM top_scorers ts
     JOIN players p ON p.id = ts.player_id
     JOIN teams   t ON t.id = ts.team_id
     WHERE ts.league_id = ? AND ts.season = ?
     ORDER BY ts.rank ASC
     LIMIT ?`,
    [leagueId, season, limit]
  );
  return rows.map((r): TopScorerDTO => ({
    rank: r.rank, playerId: r.player_id, playerName: r.player_name,
    playerPhoto: r.player_photo, teamId: r.team_id, teamName: r.team_name_es,
    teamSlug: r.team_slug, teamLogo: r.team_logo, goals: r.goals,
    assists: r.assists, yellowCards: 0, redCards: 0, appearances: r.games_played,
  }));
}

export async function getTopScorersByTeam(
  teamId: number,
  leagueId: number,
  season: number,
  limit = 5
): Promise<TopScorerDTO[]> {
  const rows = await query<TopScorerRow>(
    `SELECT ts.rank, ts.player_id,
            p.name AS player_name, p.photo_url AS player_photo,
            t.id AS team_id, t.name_es AS team_name_es, t.slug AS team_slug, t.logo_url AS team_logo,
            ts.goals, ts.penalties, ts.assists, ts.games_played
     FROM top_scorers ts
     JOIN players p ON p.id = ts.player_id
     JOIN teams   t ON t.id = ts.team_id
     WHERE ts.league_id = ? AND ts.season = ? AND ts.team_id = ?
     ORDER BY ts.goals DESC
     LIMIT ?`,
    [leagueId, season, teamId, limit]
  );
  return rows.map((r): TopScorerDTO => ({
    rank: r.rank, playerId: r.player_id, playerName: r.player_name,
    playerPhoto: r.player_photo, teamId: r.team_id, teamName: r.team_name_es,
    teamSlug: r.team_slug, teamLogo: r.team_logo, goals: r.goals,
    assists: r.assists, yellowCards: 0, redCards: 0, appearances: r.games_played,
  }));
}

export async function getPlayerById(id: number): Promise<PlayerDTO | null> {
  const row = await queryOne<PlayerRow>(
    `SELECT p.*, t.id AS team_id, t.name AS team_name, t.slug AS team_slug
     FROM players p
     LEFT JOIN fixture_lineup_players flp ON flp.player_id = p.id
     LEFT JOIN fixture_lineups fl ON fl.id = flp.lineup_id
     LEFT JOIN teams t ON t.id = fl.team_id
     WHERE p.id = ?
     LIMIT 1`,
    [id]
  );
  if (!row) return null;
  return {
    id: row.id, name: row.name, firstname: row.first_name, lastname: row.last_name,
    nationality: row.nationality, position: row.position, age: null,
    photoUrl: row.photo_url, teamId: row.team_id, teamName: row.team_name, teamSlug: row.team_slug,
  };
}
