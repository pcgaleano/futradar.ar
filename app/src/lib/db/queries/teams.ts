import { query, queryOne } from '../pool';
import type { TeamDTO, TeamMiniDTO } from '@/lib/dto/team';

interface TeamRow {
  id: number; name: string; name_es: string; slug: string; short_name: string | null;
  logo_url: string | null; founded: number | null; venue_name: string | null;
  venue_city: string | null; has_page: number;
}

function rowToDTO(r: TeamRow): TeamDTO {
  return {
    id: r.id, name: r.name, nameEs: r.name_es, shortName: r.short_name,
    slug: r.slug, logoUrl: r.logo_url, venueId: null, venueName: r.venue_name,
    venueCapacity: null, city: r.venue_city, founded: r.founded,
    hasPage: Boolean(r.has_page),
  };
}

export async function getTeamBySlug(slug: string): Promise<TeamDTO | null> {
  const row = await queryOne<TeamRow>(
    `SELECT * FROM teams WHERE slug = ? LIMIT 1`,
    [slug]
  );
  return row ? rowToDTO(row) : null;
}

export async function getTeamById(id: number): Promise<TeamDTO | null> {
  const row = await queryOne<TeamRow>(
    `SELECT * FROM teams WHERE id = ? LIMIT 1`,
    [id]
  );
  return row ? rowToDTO(row) : null;
}

export async function getTeamsByLeague(leagueId: number, season: number): Promise<TeamMiniDTO[]> {
  const rows = await query<TeamRow>(
    `SELECT t.id, t.name, t.name_es, t.slug, t.logo_url
     FROM teams t
     JOIN team_seasons ts ON ts.team_id = t.id
     WHERE ts.league_id = ? AND ts.season = ?
     ORDER BY t.name_es ASC`,
    [leagueId, season]
  );
  return rows.map((r) => ({
    id: r.id, name: r.name, nameEs: r.name_es, slug: r.slug, logoUrl: r.logo_url,
  }));
}

export async function getAllTeamsWithPage(): Promise<TeamMiniDTO[]> {
  const rows = await query<TeamRow>(
    `SELECT id, name, name_es, slug, logo_url FROM teams WHERE has_page = TRUE ORDER BY name_es ASC`
  );
  return rows.map((r) => ({
    id: r.id, name: r.name, nameEs: r.name_es, slug: r.slug, logoUrl: r.logo_url,
  }));
}

export async function getTeamLeagueId(teamId: number, season: number): Promise<number | null> {
  const rows = await query<{ league_id: number }>(
    `SELECT league_id FROM team_seasons WHERE team_id = ? AND season = ? LIMIT 1`,
    [teamId, season]
  );
  return rows[0]?.league_id ?? null;
}

// For SearchBox autocomplete
export async function searchTeams(q: string): Promise<TeamMiniDTO[]> {
  const rows = await query<TeamRow>(
    `SELECT id, name, name_es, slug, logo_url
     FROM teams
     WHERE (name_es LIKE ? OR name LIKE ?) AND has_page = TRUE
     ORDER BY name_es ASC
     LIMIT 10`,
    [`%${q}%`, `%${q}%`]
  );
  return rows.map((r) => ({
    id: r.id, name: r.name, nameEs: r.name_es, slug: r.slug, logoUrl: r.logo_url,
  }));
}
