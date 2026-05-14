/**
 * Runs before any test (Jest `setupFiles`).
 * Avoids failures when importing `../lib/prisma` or `pathfinding` without `.env` (e.g. CI).
 * Unit tests mock Prisma; no real DB connection is opened.
 */
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'mysql://test:test@127.0.0.1:3306/railroad_test';
}
