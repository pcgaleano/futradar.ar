/**
 * Job: live-matches
 * Fires every 1 minute when there are live matches.
 *
 * Strategy:
 * 1. GET fixtures?live=all → list of live fixture IDs in AR leagues
 * 2. For each LP fixture → GET /fixtures?id=X (events + stats)
 * 3. For all others (PN, CA) → just update score/status from bulk response
 */
import { apiFetch } from '@/lib/api-football/client';
import { execute, query } from '@/lib/db/pool';
import { LEAGUE } from '@/lib/constants';
import { logSync, finishSync } from '../sync-log';
import type { ApiFixtureResponse } from '@/lib/api-football/types';

const LP_LEAGUES: number[] = [LEAGUE.LP, LEAGUE.CA, LEAGUE.MUNDIAL];
const ALL_LEAGUES: number[] = Object.values(LEAGUE);

export async function runLiveMatches(): Promise<void> {
  const logId = await logSync('live-matches');
  let apiCalls = 0;
  let affected = 0;

  try {
    // 1. Get all live fixtures
    const bulk = await apiFetch<ApiFixtureResponse>('fixtures', { live: 'all' });
    apiCalls++;

    const liveFixtures = bulk.response.filter((f) =>
      ALL_LEAGUES.includes(f.league.id as (typeof ALL_LEAGUES)[number])
    );

    if (liveFixtures.length === 0) {
      await finishSync(logId, 'success', apiCalls, 0);
      return;
    }

    // 2. Update scores from bulk response (fast, no extra calls)
    for (const f of liveFixtures) {
      await execute(
        `UPDATE fixtures SET
           status      = ?,
           status_long = ?,
           elapsed     = ?,
           goals_home  = ?,
           goals_away  = ?,
           score_ht_home = ?,
           score_ht_away = ?
         WHERE id = ?`,
        [
          f.fixture.status.short,
          f.fixture.status.long,
          f.fixture.status.elapsed,
          f.goals.home,
          f.goals.away,
          f.score.halftime.home,
          f.score.halftime.away,
          f.fixture.id,
        ]
      );
      affected++;
    }

    // 3. For LP fixtures: sync events (goals, cards, subs)
    const lpFixtures = liveFixtures.filter((f) => LP_LEAGUES.includes(f.league.id));
    for (const f of lpFixtures) {
      try {
        const detail = await apiFetch<ApiFixtureResponse>('fixtures', {
          id: f.fixture.id,
        });
        apiCalls++;
        await upsertEvents(f.fixture.id, detail.response[0]);
      } catch (err) {
        console.warn(`[live-matches] Failed to get events for fixture ${f.fixture.id}:`, err);
      }
    }

    await finishSync(logId, 'success', apiCalls, affected);
    console.log(`[live-matches] Updated ${affected} fixtures, ${apiCalls} API calls`);
  } catch (err) {
    await finishSync(logId, 'error', apiCalls, affected, String(err));
    throw err;
  }
}

async function upsertEvents(fixtureId: number, raw: ApiFixtureResponse): Promise<void> {
  // Not available in fixtures?events=true directly; events come via /fixtures/events
  // This is a placeholder for the correct endpoint call
  void fixtureId;
  void raw;
}
