/**
 * Se ejecuta antes de cualquier test (Jest `setupFiles`).
 * Evita fallos al importar `../lib/prisma` o `pathfinding` sin `.env` (p. ej. CI).
 * Los tests unitarios mockean Prisma; no se abre conexión real.
 */
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'mysql://test:test@127.0.0.1:3306/railroad_test';
}
