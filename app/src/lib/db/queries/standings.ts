import { query } from '../pool';
import type { StandingRowDTO } from '@/lib/dto/standing';

interface StandingRow {
  rank: number; league_id: number; season: number; group_name: string;
  team_id: number; team_name_es: string; team_slug: string; team_logo: string | null;
  points: number; played: number; won: number; drawn: number; lost: number;
  goals_for: number; goals_against: number; goal_diff: number;
  form: string | null; description: string | null;
}

function rowToDTO(r: StandingRow): StandingRowDTO {
  const desc = (r.description || '').toLowerCase();
  let zone: StandingRowDTO['zone'] = null;
  if (desc.includes('relegat') || desc.includes('descens')) zone = 'relegation';
  else if (desc.includes('promot') || desc.includes('libertad') || desc.includes('ascens')) zone = 'promotion';
  else if (desc.includes('playoff')) zone = 'playoff';

  return {
    rank: r.rank, teamId: r.team_id, teamName: r.team_name_es,
    teamNameEs: r.team_name_es, teamSlug: r.team_slug, teamLogo: r.team_logo,
    groupName: r.group_name, played: r.played, win: r.won, draw: r.drawn, lose: r.lost,
    goalsFor: r.goals_for, goalsAgainst: r.goals_against, goalsDiff: r.goal_diff,
    points: r.points, form: r.form, description: r.description, zone,
  };
}

export async function getStandings(
  leagueId: number,
  season: number,
  groupName = 'General'
): Promise<StandingRowDTO[]> {
  const rows = await query<StandingRow>(
    `SELECT s.rank, s.league_id, s.season, s.group_name,
            s.team_id, t.name_es AS team_name_es, t.slug AS team_slug, t.logo_url AS team_logo,
            s.points, s.played, s.won, s.drawn, s.lost,
            s.goals_for, s.goals_against, s.goal_diff, s.form, s.description
     FROM standings s
     JOIN teams t ON t.id = s.team_id
     WHERE s.league_id = ? AND s.season = ? AND s.group_name = ?
     ORDER BY s.rank ASC`,
    [leagueId, season, groupName]
  );
  return rows.map(rowToDTO);
}

export async function getTeamStandingPosition(
  teamId: number,
  leagueId: number,
  season: number
): Promise<number | null> {
  const rows = await query<{ rank: number }>(
    `SELECT \`rank\` FROM standings WHERE team_id = ? AND league_id = ? AND season = ? LIMIT 1`,
    [teamId, leagueId, season]
  );
  return rows[0]?.rank ?? null;
}
