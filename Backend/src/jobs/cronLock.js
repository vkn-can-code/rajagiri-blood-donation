// src/jobs/cronLock.js
// Helpers that keep cron jobs safe when more than one Node process runs.

// RUN_CRON gates scheduling: only "true" (default when unset, so single-instance
// setups keep working) starts jobs. Set RUN_CRON=false on every extra instance.
const shouldRunCron = (env = process.env) => String(env.RUN_CRON ?? 'true').toLowerCase() === 'true';

// Stable numeric key per job name for pg advisory locks.
const lockKey = (name) => {
  let h = 0;
  for (const c of name) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0;
  return h;
};

/**
 * Runs fn only if this process wins pg_try_advisory_lock for `name`.
 * The lock is session-scoped, so we pin one pooled connection for lock+unlock.
 */
const withAdvisoryLock = async (sequelize, name, fn) => {
  const key = lockKey(name);
  const conn = await sequelize.connectionManager.getConnection();
  try {
    const res = await conn.query('SELECT pg_try_advisory_lock($1) AS locked', [key]);
    if (!res.rows[0].locked) {
      console.log(`[cron] ${name}: skipped, another instance holds the lock`);
      return false;
    }
    try {
      await fn();
    } finally {
      await conn.query('SELECT pg_advisory_unlock($1)', [key]);
    }
    return true;
  } finally {
    sequelize.connectionManager.releaseConnection(conn);
  }
};

/**
 * Atomically claims due scheduled emails: flips them to 'sending' inside one
 * UPDATE using FOR UPDATE SKIP LOCKED, so two ticks or two instances never
 * get the same row. Rows stuck in 'sending' for over 5 min are reclaimed.
 */
const CLAIM_SQL = `
  UPDATE "EmailLogs" SET status = 'sending', "updatedAt" = NOW()
  WHERE id IN (
    SELECT id FROM "EmailLogs"
    WHERE (status = 'scheduled' AND scheduled_at <= NOW())
       OR (status = 'sending' AND "updatedAt" < NOW() - INTERVAL '5 minutes')
    ORDER BY scheduled_at
    FOR UPDATE SKIP LOCKED
    LIMIT :limit
  )
  RETURNING id`;

const claimDueEmails = async (sequelize, limit = 50) => {
  const [rows] = await sequelize.query(CLAIM_SQL, { replacements: { limit } });
  return rows.map((r) => r.id);
};

module.exports = { shouldRunCron, lockKey, withAdvisoryLock, claimDueEmails, CLAIM_SQL };
