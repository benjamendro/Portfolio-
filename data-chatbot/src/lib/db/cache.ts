import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'chatbot.db');

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!db) {
    const fs = require('fs');
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');

    db.exec(`
      CREATE TABLE IF NOT EXISTS cache (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        ttl_seconds INTEGER NOT NULL DEFAULT 3600
      );
    `);
  }
  return db;
}

/**
 * Get a cached value. Returns null if not found or expired.
 */
export function getCached<T>(key: string): T | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM cache WHERE key = ?').get(key) as
    | { key: string; value: string; created_at: string; ttl_seconds: number }
    | undefined;

  if (!row) return null;

  const createdAt = new Date(row.created_at).getTime();
  const expiresAt = createdAt + row.ttl_seconds * 1000;

  if (Date.now() > expiresAt) {
    db.prepare('DELETE FROM cache WHERE key = ?').run(key);
    return null;
  }

  return JSON.parse(row.value) as T;
}

/**
 * Set a cache value with a TTL.
 * Default TTL: 1 hour for search results, 24 hours for static data.
 */
export function setCache(key: string, value: unknown, ttlSeconds: number = 3600): void {
  const db = getDb();
  db.prepare(
    `INSERT OR REPLACE INTO cache (key, value, created_at, ttl_seconds)
     VALUES (?, ?, datetime('now'), ?)`
  ).run(key, JSON.stringify(value), ttlSeconds);
}

/**
 * Clear expired cache entries.
 */
export function clearExpiredCache(): number {
  const db = getDb();
  const result = db.prepare(
    `DELETE FROM cache WHERE datetime(created_at, '+' || ttl_seconds || ' seconds') < datetime('now')`
  ).run();
  return result.changes;
}

/**
 * Clear all cache.
 */
export function clearAllCache(): void {
  const db = getDb();
  db.prepare('DELETE FROM cache').run();
}
