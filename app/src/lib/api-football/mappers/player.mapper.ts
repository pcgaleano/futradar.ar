import type { ApiTopScorerResponse } from '../types';
import type { TopScorerDTO } from '@/lib/dto/player';
import { toSlug } from '@/lib/slugs';

export function mapTopScorer(raw: ApiTopScorerResponse, rank: number): TopScorerDTO {
  const stats = raw.statistics[0];
  return {
    rank,
    playerId: raw.player.id,
    playerName: raw.player.name,
    playerPhoto: raw.player.photo || null,
    teamId: stats.team.id,
    teamName: stats.team.name,
    teamSlug: toSlug(stats.team.name),
    teamLogo: stats.team.logo || null,
    goals: stats.goals.total ?? 0,
    assists: stats.goals.assists ?? 0,
    yellowCards: stats.cards.yellow,
    redCards: stats.cards.red,
    appearances: stats.games.appearences,
  };
}
