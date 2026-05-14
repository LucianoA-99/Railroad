#!/bin/sh
set -e

echo "Applying Prisma schema..."
cd /app/packages/database
npx prisma db push

echo "Seeding database..."
npx prisma db seed

echo "Starting API..."
cd /app
exec npm run dev:api
