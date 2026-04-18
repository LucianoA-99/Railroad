"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const adapter_mariadb_1 = require("@prisma/adapter-mariadb");
const client_1 = require("../generated/prisma/client");
const Estaciondata_json_1 = __importDefault(require("./estacionData.json"));
const rutaData_json_1 = __importDefault(require("./rutaData.json"));
const recorridosData_json_1 = __importDefault(require("./recorridosData.json"));
const geoUtils_1 = require("./geoUtils");
const adapter = new adapter_mariadb_1.PrismaMariaDb(process.env.DATABASE_URL);
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
        throw new Error("DATABASE_URL no está definida en el .env");
    }
    if (!prisma) {
        throw new Error("No se pudo inicializar el cliente de Prisma");
    }
    // Seed Estaciones
    for (const estacion of Estaciondata_json_1.default.estaciones) {
        await prisma.estaciones.upsert({
            where: { NombreEstacion: estacion.NombreEstacion },
            update: {
                lat: new client_1.Prisma.Decimal(estacion.lat),
                lon: new client_1.Prisma.Decimal(estacion.lon),
                Accesible: estacion.Accesible,
            },
            create: {
                NombreEstacion: estacion.NombreEstacion,
                lat: new client_1.Prisma.Decimal(estacion.lat),
                lon: new client_1.Prisma.Decimal(estacion.lon),
                Accesible: estacion.Accesible,
            },
        });
        console.log(`Estación ${estacion.NombreEstacion} procesada.`);
    }
    // Seed Rutas
    for (const ruta of rutaData_json_1.default) {
        await prisma.rutas.upsert({
            where: { NombreRuta: ruta.NombreRuta },
            update: {
                NombreRuta: ruta.NombreRuta,
            },
            create: {
                NombreRuta: ruta.NombreRuta,
            },
        });
        console.log(`Ruta ${ruta.NombreRuta} procesada.`);
    }
    // Seed Recorridos
    for (const recorrido of recorridosData_json_1.default) {
        const ruta = await prisma.rutas.findUnique({
            where: { NombreRuta: recorrido.ruta },
        });
        if (!ruta) {
            throw new Error(`Ruta ${recorrido.ruta} no encontrada`);
        }
        await prisma.rutaestacion.deleteMany({
            where: { idRuta: ruta.idRutas },
        });
        const estacionesSinDuplicados = [...new Set(recorrido.estaciones)];
        let orden = 1;
        let estacionPrevia = null;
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
                const distancia = (0, geoUtils_1.calcularDistanciaHaversine)(Number(estacionPrevia.lat), Number(estacionPrevia.lon), Number(estacion.lat), Number(estacion.lon));
                await prisma.tramoruta.create({
                    data: {
                        idRuta: ruta.idRutas,
                        idEstacionInicio: estacionPrevia.idEstacion,
                        idEstacionFin: estacion.idEstacion,
                        distancia_km: distancia,
                        ordenTramo: orden - 1,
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
    .then(async () => {
    if (prisma)
        await prisma.$disconnect();
    process.exit(0);
})
    .catch(async (e) => {
    console.error("❌ Error:", e);
    if (prisma)
        await prisma.$disconnect();
    process.exit(1);
});
