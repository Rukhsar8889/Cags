// db.ts
import { Pool, PoolClient, QueryResult } from 'pg';

let pool: Pool | null = null;

function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }
  return pool;
}

// NEW: get a dedicated client (for transactions)
export async function getClient(): Promise<PoolClient> {
  return getPool().connect();
}

// UPDATED: optional client param (old calls still work)
export async function executeQuery(
  query: string,
  params: any[] = [],
  client?: PoolClient
): Promise<QueryResult> {
  const runner: Pool | PoolClient = client ?? getPool();
  try {
    return await runner.query(query, params);
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// NEW: helper to run a function inside BEGIN/COMMIT with rollback on error
export async function withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getClient();
  try {
    await client.query('BEGIN');
    const out = await fn(client);
    await client.query('COMMIT');
    return out;
  } catch (err) {
    try { await client.query('ROLLBACK'); } catch (rbErr) { console.error('Rollback failed:', rbErr); }
    throw err;
  } finally {
    client.release();
  }
}

export async function closeDatabase(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
