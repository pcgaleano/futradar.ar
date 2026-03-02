import { execute, queryOne } from '@/lib/db/pool';

export async function logSync(jobType: string, leagueId?: number, season?: number): Promise<number> {
  const result = await execute(
    `INSERT INTO sync_log (job_type, league_id, season, status) VALUES (?, ?, ?, 'running')`,
    [jobType, leagueId ?? null, season ?? null]
  );
  return result.insertId;
}

export async function finishSync(
  logId: number,
  status: 'success' | 'error',
  apiCalls: number,
  recordsAffected: number,
  errorMessage?: string
): Promise<void> {
  await execute(
    `UPDATE sync_log SET
       status = ?, finished_at = NOW(),
       api_calls_made = ?, records_affected = ?,
       error_message = ?
     WHERE id = ?`,
    [status, apiCalls, recordsAffected, errorMessage ?? null, logId]
  );
}
