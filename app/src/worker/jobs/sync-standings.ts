/**
 * Job: sync-standings
 * Syncs standings for league-type competitions (LP, PN).
 * Runs every 30 minutes.
 */
import { apiFetch } from '@/lib/api-football/client';
import { execute } from '@/lib/db/pool';
import { LEAGUE, CURRENT_SEASON } from '@/lib/constants';
import { logSync, finishSync } from '../sync-log';
import type { ApiStandingResponse } from '@/lib/api-football/types';

const STANDING_LEAGUES = [LEAGUE.LP, LEAGUE.PN];

export async function runSyncStandings(): Promise<void> {
  const logId = await logSync('sync-standings');
  let apiCalls = 0;
  let affected = 0;

  try {
    for (const leagueId of STANDING_LEAGUES) {
      try {
        const res = await apiFetch<ApiStandingResponse>('standings', {
          league: leagueId,
          season: CURRENT_SEASON,
        });
        apiCalls++;

        const leagueData = res.response[0]?.league;
        if (!leagueData) continue;

        for (const group of leagueData.standings) {
          for (const row of group) {
            await execute(
              `INSERT INTO standings
                 (league_id, season, group_name, \`rank\`, team_id,
                  points, played, won, drawn, lost,
                  goals_for, goals_against, goal_diff, form, description)
               VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
               ON DUPLICATE KEY UPDATE
                 \`rank\`=VALUES(\`rank\`), points=VALUES(points),
                 played=VALUES(played), won=VALUES(won),
                 drawn=VALUES(drawn), lost=VALUES(lost),
                 goals_for=VALUES(goals_for), goals_against=VALUES(goals_against),
                 goal_diff=VALUES(goal_diff), form=VALUES(form),
                 description=VALUES(description)`,
              [
                leagueId, CURRENT_SEASON, row.group ?? 'General',
                row.rank, row.team.id,
                row.points, row.all.played, row.all.win, row.all.draw, row.all.lose,
                row.all.goals.for, row.all.goals.against, row.goalsDiff,
                row.form, row.description,
              ]
            );
            affected++;
          }
        }

        console.log(`[sync-standings] League ${leagueId}: updated`);
      } catch (err) {
        console.error(`[sync-standings] League ${leagueId} error:`, err);
      }
    }

    await finishSync(logId, 'success', apiCalls, affected);
  } catch (err) {
    await finishSync(logId, 'error', apiCalls, affected, String(err));
    throw err;
  }
}
