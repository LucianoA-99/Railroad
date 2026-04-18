import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export const getMapaData = async (req: Request, res: Response) => {
  try {
    const estaciones = await prisma.estaciones.findMany();

    const rutasConEstaciones = await prisma.rutas.findMany({
      include: {
        rutaestacion: {
          orderBy: {
            Orden: 'asc'
          },
          include: {
            estaciones: true
          }
        }
      }
    });

    const recorridos = rutasConEstaciones.map(ruta => ({
      idRuta: ruta.idRutas,
      nombre: ruta.NombreRuta,
      estaciones: ruta.rutaestacion.map(re => re.estaciones.NombreEstacion)
    }));

    res.json({
      estaciones: estaciones.map(e => ({
        idEstacion: e.idEstacion,
        NombreEstacion: e.NombreEstacion,
        lat: Number(e.lat),
        lon: Number(e.lon),
        Accesible: e.Accesible
      })),
      recorridos
    });
  } catch (error) {
    console.error("Error al obtener datos del mapa:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};