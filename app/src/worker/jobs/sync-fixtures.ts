/**
 * Job: sync-fixtures
 * Syncs upcoming + recent fixtures for all 5 leagues.
 * Runs every 30 minutes.
 */
import { apiFetch } from '@/lib/api-football/client';
import { execute, query } from '@/lib/db/pool';
import { LEAGUE, CURRENT_SEASON } from '@/lib/constants';
import { logSync, finishSync } from '../sync-log';
import { formatInTimeZone } from 'date-fns-tz';
import type { ApiFixtureResponse } from '@/lib/api-football/types';

const AR_TZ = 'America/Argentina/Buenos_Aires';

export async function runSyncFixtures(): Promise<void> {
  const logId = await logSync('sync-fixtures');
  let apiCalls = 0;
  let affected = 0;

  try {
    for (const leagueId of Object.values(LEAGUE)) {
      try {
        const res = await apiFetch<ApiFixtureResponse>('fixtures', {
          league: leagueId,
          season: CURRENT_SEASON,
        });
        apiCalls++;

        for (const f of res.response) {
          const dateStr = f.fixture.timestamp
            ? formatInTimeZone(new Date(f.fixture.timestamp * 1000), AR_TZ, 'yyyy-MM-dd')
            : null;
          const kickOff = f.fixture.timestamp
            ? formatInTimeZone(new Date(f.fixture.timestamp * 1000), AR_TZ, 'HH:mm:ss')
            : null;

          // Upsert team home
          await upsertTeam(f.teams.home.id, f.teams.home.name, f.teams.home.logo);
          // Upsert team away
          await upsertTeam(f.teams.away.id, f.teams.away.name, f.teams.away.logo);

          await execute(
            `INSERT INTO fixtures
               (id, league_id, season, round, date, timestamp_utc, kick_off,
                venue_name, venue_city, referee, status, status_long, elapsed,
                home_team_id, away_team_id,
                goals_home, goals_away,
                score_ht_home, score_ht_away,
                score_ft_home, score_ft_away,
                score_et_home, score_et_away,
                score_pen_home, score_pen_away)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
             ON DUPLICATE KEY UPDATE
               status      = VALUES(status),
               status_long = VALUES(status_long),
               elapsed     = VALUES(elapsed),
               goals_home  = VALUES(goals_home),
               goals_away  = VALUES(goals_away),
               score_ht_home = VALUES(score_ht_home),
               score_ht_away = VALUES(score_ht_away),
               score_ft_home = VALUES(score_ft_home),
               score_ft_away = VALUES(score_ft_away),
               score_et_home = VALUES(score_et_home),
               score_et_away = VALUES(score_et_away),
               score_pen_home = VALUES(score_pen_home),
               score_pen_away = VALUES(score_pen_away),
               date = VALUES(date),
               kick_off = VALUES(kick_off),
               round = VALUES(round),
               referee = VALUES(referee)`,
            [
              f.fixture.id, leagueId, CURRENT_SEASON, f.league.round ?? '',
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

        console.log(`[sync-fixtures] League ${leagueId}: ${res.response.length} fixtures`);
      } catch (err) {
        console.error(`[sync-fixtures] League ${leagueId} error:`, err);
      }
    }

    await finishSync(logId, 'success', apiCalls, affected);
  } catch (err) {
    await finishSync(logId, 'error', apiCalls, affected, String(err));
    throw err;
  }
}

async function upsertTeam(id: number, name: string, logo: string): Promise<void> {
  const slug = name.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '').trim()
    .replace(/\s+/g, '-').replace(/-+/g, '-');

  await execute(
    `INSERT INTO teams (id, name, name_es, slug, logo_url)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE logo_url = VALUES(logo_url)`,
    [id, name, name, slug, logo]
  );
}
