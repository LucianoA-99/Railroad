/**
 * Copiá a jest.setup.env.cjs si no existe. Solo define un DATABASE_URL de prueba
 * para imports que cargan Prisma; los unitarios mockean la base.
 */
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'mysql://test:test@127.0.0.1:3306/railroad_test';
}
