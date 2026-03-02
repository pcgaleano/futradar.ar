/**
 * Job: backfill
 * Fills historical data from 2020 to CURRENT_SEASON-1.
 * Runs once daily at 04:00 AR. Idempotent.
 */
import { apiFetch } from '@/lib/api-football/client';
import { execute, query } from '@/lib/db/pool';
import { LEAGUE, BACKFILL_FROM_SEASON, CURRENT_SEASON } from '@/lib/constants';
import { logSync, finishSync } from '../sync-log';
import { formatInTimeZone } from 'date-fns-tz';
import type { ApiFixtureResponse } from '@/lib/api-football/types';

const AR_TZ = 'America/Argentina/Buenos_Aires';

export async function runBackfill(): Promise<void> {
  const logId = await logSync('backfill');
  let apiCalls = 0;
  let affected = 0;

  try {
    for (const leagueId of Object.values(LEAGUE)) {
      for (let season = BACKFILL_FROM_SEASON; season < CURRENT_SEASON; season++) {
        // Check if already backfilled (has fixtures for this season)
        const rows = await query<{ cnt: number }>(
          `SELECT COUNT(*) AS cnt FROM fixtures WHERE league_id = ? AND season = ? AND status = 'FT'`,
          [leagueId, season]
        );
        if ((rows[0]?.cnt ?? 0) > 0) {
          continue; // Already have data, skip
        }

        try {
          const res = await apiFetch<ApiFixtureResponse>('fixtures', {
            league: leagueId,
            season,
          });
          apiCalls++;

          for (const f of res.response) {
            const dateStr = f.fixture.timestamp
              ? formatInTimeZone(new Date(f.fixture.timestamp * 1000), AR_TZ, 'yyyy-MM-dd')
              : null;
            const kickOff = f.fixture.timestamp
              ? formatInTimeZone(new Date(f.fixture.timestamp * 1000), AR_TZ, 'HH:mm:ss')
              : null;

            // Upsert teams
            for (const side of [f.teams.home, f.teams.away]) {
              const slug = side.name.toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9\s-]/g, '').trim()
                .replace(/\s+/g, '-').replace(/-+/g, '-');
              await execute(
                `INSERT INTO teams (id, name, name_es, slug, logo_url)
                 VALUES (?, ?, ?, ?, ?)
                 ON DUPLICATE KEY UPDATE logo_url = VALUES(logo_url)`,
                [side.id, side.name, side.name, slug, side.logo]
              );
            }

            await execute(
              `INSERT IGNORE INTO fixtures
                 (id, league_id, season, round, date, timestamp_utc, kick_off,
                  venue_name, venue_city, referee, status, status_long, elapsed,
                  home_team_id, away_team_id,
                  goals_home, goals_away,
                  score_ht_home, score_ht_away,
                  score_ft_home, score_ft_away,
                  score_et_home, score_et_away,
                  score_pen_home, score_pen_away)
               VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
              [
                f.fixture.id, leagueId, season, f.league.round ?? '',
                dateStr, f.fixture.timestamp, kickOff,
                f.fixture.venue.name, f.fixture.venue.city, f.fixture.referee,
                f.fixture.status.short, f.fixture.status.long, f.fixture.status.elapsed,
                f.teams.home.id, f.teams.away.id,
                f.goals.home, f.goals.away,
                f.score.halftime.home, f.score.halftime.away,
                f.score.fulltime.home, f.score.fulltime.away,
                f.score.extratime.home, f.score.extratime.away,
                f.score.penalty.home, f.score.penalty.away,
              ]
            );
            affected++;
          }

          console.log(`[backfill] League ${leagueId} season ${season}: ${res.response.length} fixtures`);
          // Small pause between seasons to avoid hammering the API
          await new Promise((r) => setTimeout(r, 2000));
        } catch (err) {
          console.error(`[backfill] League ${leagueId} season ${season} error:`, err);
        }
      }
    }

    await finishSync(logId, 'success', apiCalls, affected);
  } catch (err) {
    await finishSync(logId, 'error', apiCalls, affected, String(err));
    throw err;
  }
}
