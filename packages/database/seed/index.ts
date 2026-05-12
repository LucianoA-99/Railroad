import "dotenv/config";
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { Prisma, PrismaClient } from '../generated/prisma/client'
import estacionesData from './estacionData.json';
import rutaData from './rutaData.json';
import recorridosData from './recorridosData.json';
import { calcularDistancia } from '../src/geoUtils';

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

  interface Recorrido {
  ruta: string;
  estaciones: string[]; 
  }

async function main() {

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL no está definida en el .env");
  }

  if (!prisma) {
    throw new Error("No se pudo inicializar el cliente de Prisma");
  }

  const rolesSeed = [
    { idRoles: 1, NombreRol: 'Admin' },
    { idRoles: 2, NombreRol: 'Observador' },
  ] as const;

  for (const rol of rolesSeed) {
    await prisma.roles.upsert({
      where: { idRoles: rol.idRoles },
      update: { NombreRol: rol.NombreRol },
      create: { idRoles: rol.idRoles, NombreRol: rol.NombreRol },
    });
    console.log(`Rol ${rol.NombreRol} procesado.`);
  }
    
    // Seed Estaciones
    for (const estacion of estacionesData.estaciones) { 
    await prisma.estaciones.upsert({
        where: { NombreEstacion: estacion.NombreEstacion },
        update: {
            lat: new Prisma.Decimal(estacion.lat),
            lon: new Prisma.Decimal(estacion.lon),
            Accesible: estacion.Accesible,
        },
        create: {
            NombreEstacion: estacion.NombreEstacion,
            lat: new Prisma.Decimal(estacion.lat),
            lon: new Prisma.Decimal(estacion.lon),
            Accesible: estacion.Accesible,
        },
    });
        console.log(`Estación ${estacion.NombreEstacion} procesada.`);
}

    // Seed Rutas
    for (const ruta of rutaData) { 
    await prisma.rutas.upsert({
        where: { NombreRuta: ruta.NombreRuta },
        update: { NombreRuta: ruta.NombreRuta },
        create: { NombreRuta: ruta.NombreRuta },
    });
    console.log(`Ruta ${ruta.NombreRuta} procesada.`);
    }

    // Seed Recorridos
  for (const recorrido of recorridosData) {
    const ruta = await prisma.rutas.findUnique({
    where: { NombreRuta: recorrido.ruta },
  });

  if (!ruta) {
    throw new Error(`Ruta ${recorrido.ruta} no encontrada`);
  }

  await prisma.tramoruta.deleteMany({
    where: { idRuta: ruta.idRutas },
  });

  await prisma.rutaestacion.deleteMany({
    where: { idRuta: ruta.idRutas },
  });

  const estacionesSinDuplicados = [...new Set(recorrido.estaciones)];
  let orden = 1;
  let estacionPrevia: any = null;

  for (const nombreEstacion of estacionesSinDuplicados) {
    const estacion = await prisma.estaciones.findUnique({
      where: { NombreEstacion: nombreEstacion },
    });

    if (!estacion) {
      throw new Error(`Estación ${nombreEstacion} no encontrada`);
    }

    await prisma.rutaestacion.create({
      data: {
        idRuta: ruta.idRutas,
        idEstacion: estacion.idEstacion,
        Orden: orden,
      },
    });

    if (estacionPrevia) {
      const distancia = calcularDistancia(
        Number(estacionPrevia.lat),
        Number(estacionPrevia.lon),
        Number(estacion.lat),
        Number(estacion.lon)
      );

      await prisma.tramoruta.create({
        data: {
          idRuta: ruta.idRutas,
          idEstacionInicio: estacionPrevia.idEstacion,
          idEstacionFin: estacion.idEstacion,
          distancia_km: distancia,
          ordenTramo : orden - 1,
        }
      });
    }

    estacionPrevia = estacion;
    orden++;
  }

  console.log(`✅ Ruta ${recorrido.ruta} reconstruida`);
}



}

main()
  .then(async () => { if (prisma) await prisma.$disconnect();
    process.exit(0)
   })
  .catch(async (e) => {
    console.error("❌ Error:", e);
    if (prisma) await prisma.$disconnect();
    process.exit(1);
  });