import type { ApiStanding } from '../types';
import type { StandingRowDTO } from '@/lib/dto/standing';
import { toSlug } from '@/lib/slugs';

function descriptionToZone(desc: string | null): StandingRowDTO['zone'] {
  if (!desc) return null;
  const d = desc.toLowerCase();
  if (d.includes('relegat') || d.includes('descens')) return 'relegation';
  if (d.includes('promot') || d.includes('ascens') || d.includes('libertadores') || d.includes('sudamerican')) return 'promotion';
  if (d.includes('playoff')) return 'playoff';
  return null;
}

export function mapStandingRow(raw: ApiStanding): StandingRowDTO {
  return {
    rank: raw.rank,
    teamId: raw.team.id,
    teamName: raw.team.name,
    teamNameEs: raw.team.name,
    teamSlug: toSlug(raw.team.name),
    teamLogo: raw.team.logo || null,
    groupName: raw.group || 'General',
    played: raw.all.played,
    win: raw.all.win,
    draw: raw.all.draw,
    lose: raw.all.lose,
    goalsFor: raw.all.goals.for,
    goalsAgainst: raw.all.goals.against,
    goalsDiff: raw.goalsDiff,
    points: raw.points,
    form: raw.form,
    description: raw.description,
    zone: descriptionToZone(raw.description),
  };
}
