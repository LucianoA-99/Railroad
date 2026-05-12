#!/bin/sh
set -e

echo "Aplicando esquema Prisma..."
cd /app/packages/database
npx prisma db push

echo "Cargando datos iniciales..."
npx prisma db seed

echo "Iniciando API..."
cd /app
exec npm run dev:api
