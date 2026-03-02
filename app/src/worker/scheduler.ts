import { query } from '@/lib/db/pool';
import { STATUS_LIVE } from '@/lib/constants';
import { runLiveMatches } from './jobs/live-matches';
import { runSyncFixtures } from './jobs/sync-fixtures';
import { runSyncStandings } from './jobs/sync-standings';
import { runSyncScorers } from './jobs/sync-scorers';
import { runBackfill } from './jobs/backfill';

/** Guards to prevent concurrent job execution */
const running = {
  live: false,
  fixtures: false,
  standings: false,
  scorers: false,
  backfill: false,
};

async function hasLiveMatches(): Promise<boolean> {
  const placeholders = STATUS_LIVE.map(() => '?').join(',');
  const rows = await query<{ cnt: number }>(
    `SELECT COUNT(*) AS cnt FROM fixtures WHERE status IN (${placeholders})`,
    STATUS_LIVE
  );
  return (rows[0]?.cnt ?? 0) > 0;
}

export const scheduler = {
  async runInitialSync() {
    console.log('[scheduler] Initial sync on startup...');
    await this.runFixturesAndStandings();
    await this.runScorers();
  },

  async runLive() {
    if (running.live) return;
    const live = await hasLiveMatches().catch(() => false);
    if (!live) return; // No live matches → skip API call entirely
    running.live = true;
    try {
      await runLiveMatches();
    } catch (err) {
      console.error('[scheduler] live error:', err);
    } finally {
      running.live = false;
    }
  },

  async runFixturesAndStandings() {
    if (!running.fixtures) {
      running.fixtures = true;
      runSyncFixtures()
        .catch((err) => console.error('[scheduler] fixtures error:', err))
        .finally(() => { running.fixtures = false; });
    }
    if (!running.standings) {
      running.standings = true;
      runSyncStandings()
        .catch((err) => console.error('[scheduler] standings error:', err))
        .finally(() => { running.standings = false; });
    }
  },

  async runScorers() {
    if (running.scorers) return;
    running.scorers = true;
    runSyncScorers()
      .catch((err) => console.error('[scheduler] scorers error:', err))
      .finally(() => { running.scorers = false; });
  },

  async runBackfill() {
    if (running.backfill) return;
    running.backfill = true;
    runBackfill()
      .catch((err) => console.error('[scheduler] backfill error:', err))
      .finally(() => { running.backfill = false; });
  },
};
