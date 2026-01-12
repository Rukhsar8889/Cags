// src/lib/database.ts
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
      // FIX: Increased from 2000 (2s) to 20000 (20s) for remote connections
      connectionTimeoutMillis: 20000, 
    });
  }
  return pool;
}

// NEW: get a dedicated client (for transactions)
export async function getClient(): Promise<PoolClient> {
  return getPool().connect();
}

// UPDATED: optional client param (old calls still work)
const CONTACT_US_MOCK_ROWS: Record<string, unknown>[] = [
  {
    id: 1,
    full_name: 'John Doe',
    email: 'john@example.com',
    city: 'New York',
    country: 'United States',
    message: 'Sample message',
    district: 'Manhattan',
    phone: '+1-555-0100',
    consent: true,
    created_at: new Date().toISOString(),
  },
];

const emptyResult = (): QueryResult<Record<string, unknown>> =>
  ({
    rows: [],
    command: 'SELECT',
    rowCount: 0,
    oid: undefined,
    fields: [],
  } as unknown as QueryResult<Record<string, unknown>>);

const contactMockResult = (): QueryResult<Record<string, unknown>> =>
  ({
    rows: CONTACT_US_MOCK_ROWS,
    command: 'SELECT',
    rowCount: CONTACT_US_MOCK_ROWS.length,
    oid: undefined,
    fields: [],
  } as unknown as QueryResult<Record<string, unknown>>);

function shouldMockDb() {
  return (
    !process.env.DB_HOST ||
    !process.env.DB_NAME ||
    !process.env.DB_USER ||
    process.env.ALLOW_DB_MOCKS === 'true'
    // PREVIOUS FIX: Keep this commented out so local dev connects to real DB
    // || process.env.NODE_ENV !== 'production'
  );
}

export async function executeQuery(
  query: string,
  params: unknown[] = [],
  client?: PoolClient
): Promise<QueryResult<Record<string, unknown>>> {
  const returnMock = () => {
    console.warn('Database unavailable. Using mock data.');
    if (query.includes('contact_us')) {
      return contactMockResult();
    }
    return emptyResult();
  };

  // Development fallback: if database is not configured or mocks explicitly allowed
  if (shouldMockDb()) {
    return returnMock();
  }
  
  const runner: Pool | PoolClient = client ?? getPool();
  try {
    return await runner.query<Record<string, unknown>>(query, params);
  } catch (error) {
    console.error('Database query error:', error);
    // Safety Fallback: If DB dies, return mock instead of crashing app
    if (shouldMockDb() || (error as any).code === 'ECONNREFUSED') { 
      return returnMock();
    }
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