/**
 * Ingestion Worker — Entry point
 *
 * Runs as a separate PM2 process (futradar-worker).
 * Uses node-cron to schedule jobs. No Redis, no queues.
 *
 * Env vars required: DB_*, API_FOOTBALL_KEY, REVALIDATE_SECRET
 */
import cron from 'node-cron';
import { scheduler } from './scheduler';

console.log('[worker] Starting futradar ingestion worker...');

// Boot-time check: sync immediately on start
scheduler.runInitialSync();

// Live matches: every 1 minute, but scheduler decides if there's something live
cron.schedule('* * * * *', () => scheduler.runLive(), { timezone: 'America/Argentina/Buenos_Aires' });

// Fixtures + standings: every 30 minutes
cron.schedule('*/30 * * * *', () => scheduler.runFixturesAndStandings(), { timezone: 'America/Argentina/Buenos_Aires' });

// Top scorers: every 6 hours
cron.schedule('0 */6 * * *', () => scheduler.runScorers(), { timezone: 'America/Argentina/Buenos_Aires' });

// Backfill: once daily at 04:00 AR (07:00 UTC)
cron.schedule('0 7 * * *', () => scheduler.runBackfill(), { timezone: 'UTC' });

console.log('[worker] Scheduler running. Jobs: live(1min), fixtures(30min), scorers(6h), backfill(04:00)');
