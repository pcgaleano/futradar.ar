import { query } from '../pool';
import type { FixtureDTO } from '@/lib/dto/fixture';
import { getH2HFixtures } from './fixtures';
import { getTeamBySlug } from './teams';
import { h2hSlug } from '@/lib/slugs';

export interface H2HStats {
  teamAId: number;
  teamBId: number;
  totalMatches: number;
  teamAWins: number;
  teamBWins: number;
  draws: number;
  fixtures: FixtureDTO[];
}

export async function getH2HBySlug(matchupSlug: string): Promise<H2HStats | null> {
  // matchupSlug = "boca-juniors-vs-river-plate" (alphabetical)
  // We need to split by '-vs-' and look up both teams
  const parts = matchupSlug.split('-vs-');
  if (parts.length !== 2) return null;

  const [slugA, slugB] = parts;
  const [teamA, teamB] = await Promise.all([
    getTeamBySlug(slugA),
    getTeamBySlug(slugB),
  ]);
  if (!teamA || !teamB) return null;

  // Verify the slug is canonical (alphabetical order)
  const canonical = h2hSlug(teamA.slug, teamB.slug);
  if (canonical !== matchupSlug) return null;

  const fixtures = await getH2HFixtures(teamA.id, teamB.id, 20);
  const finished = fixtures.filter((f) => ['FT', 'AET', 'PEN'].includes(f.status));

  let teamAWins = 0, teamBWins = 0, draws = 0;
  for (const f of finished) {
    const aIsHome = f.homeTeam.id === teamA.id;
    const homeScore = f.homeScore ?? 0;
    const awayScore = f.awayScore ?? 0;
    if (homeScore === awayScore) draws++;
    else if ((aIsHome && homeScore > awayScore) || (!aIsHome && awayScore > homeScore)) teamAWins++;
    else teamBWins++;
  }

  return {
    teamAId: teamA.id, teamBId: teamB.id,
    totalMatches: finished.length,
    teamAWins, teamBWins, draws,
    fixtures,
  };
}
