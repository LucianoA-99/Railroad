import path from 'path';
import * as dotenv from 'dotenv';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../../../../packages/database/generated/prisma';

dotenv.config({ path: path.resolve(__dirname, '../../../../packages/database/.env') });

const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error("DATABASE_URL no encontrada");
}

const adapter = new PrismaMariaDb(dbUrl);

export const prisma = new PrismaClient({ adapter });