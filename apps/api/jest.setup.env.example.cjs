/**
 * Copy to `jest.setup.env.cjs` if missing. Sets a test-only `DATABASE_URL`
 * for imports that load Prisma; unit tests mock the database.
 */
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'mysql://test:test@127.0.0.1:3306/railroad_test';
}
