/**
 * Job: sync-scorers
 * Syncs top scorers for LP and PN.
 * Runs every 6 hours.
 */
import { apiFetch } from '@/lib/api-football/client';
import { execute } from '@/lib/db/pool';
import { LEAGUE, CURRENT_SEASON } from '@/lib/constants';
import { logSync, finishSync } from '../sync-log';
import type { ApiTopScorerResponse } from '@/lib/api-football/types';

const SCORER_LEAGUES = [LEAGUE.LP, LEAGUE.PN];

export async function runSyncScorers(): Promise<void> {
  const logId = await logSync('sync-scorers');
  let apiCalls = 0;
  let affected = 0;

  try {
    for (const leagueId of SCORER_LEAGUES) {
      try {
        const res = await apiFetch<ApiTopScorerResponse>('players/topscorers', {
          league: leagueId,
          season: CURRENT_SEASON,
        });
        apiCalls++;

        for (let i = 0; i < res.response.length; i++) {
          const { player, statistics } = res.response[i];
          const stats = statistics[0];
          if (!stats) continue;

          // Upsert player
          await execute(
            `INSERT INTO players (id, name, first_name, last_name, nationality, position, photo_url)
             VALUES (?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE name=VALUES(name), photo_url=VALUES(photo_url)`,
            [player.id, player.name, player.firstname, player.lastname,
             player.nationality, stats.games.position, player.photo]
          );

          await execute(
            `INSERT INTO top_scorers
               (league_id, season, \`rank\`, player_id, team_id,
                goals, penalties, assists, games_played)
             VALUES (?,?,?,?,?,?,?,?,?)
             ON DUPLICATE KEY UPDATE
               \`rank\`=VALUES(\`rank\`), goals=VALUES(goals),
               penalties=VALUES(penalties), assists=VALUES(assists),
               games_played=VALUES(games_played)`,
            [
              leagueId, CURRENT_SEASON, i + 1, player.id, stats.team.id,
              stats.goals.total ?? 0, stats.penalty.scored ?? 0,
              stats.goals.assists ?? 0, stats.games.appearences ?? 0,
            ]
          );
          affected++;
        }

        console.log(`[sync-scorers] League ${leagueId}: ${res.response.length} scorers`);
      } catch (err) {
        console.error(`[sync-scorers] League ${leagueId} error:`, err);
      }
    }

    await finishSync(logId, 'success', apiCalls, affected);
  } catch (err) {
    await finishSync(logId, 'error', apiCalls, affected, String(err));
    throw err;
  }
}
