import { Pool, PoolClient } from 'pg';
import { cfg } from './config';
export const db = new Pool({ connectionString: cfg.need('DATABASE_URL') });
export async function tx<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
  const c = await db.connect();
  try { await c.query('begin'); const r = await fn(c); await c.query('commit'); return r; }
  catch (e) { await c.query('rollback'); throw e; }
  finally { c.release(); }
}
