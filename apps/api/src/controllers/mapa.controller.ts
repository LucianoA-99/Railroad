import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

function parCanonico(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

export const getMapaData = async (req: Request, res: Response) => {
  try {
    const ahora = new Date();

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

    const eventosTramosBloqueo = await prisma.eventotramo.findMany({
      where: {
        bloqueaPaso: true,
        eventos: {
          fechainicio: { lte: ahora },
          OR: [{ fechafin: null }, { fechafin: { gte: ahora } }]
        }
      },
      include: {
        eventos: true,
        tramoruta: {
          include: {
            EstacionInicio: true,
            EstacionFin: true
          }
        }
      }
    });

    const vistos = new Set<string>();
    const tramosBloqueados: {
      idEventoTramo: number;
      tipoEvento: string;
      desde: [number, number];
      hasta: [number, number];
    }[] = [];

    for (const et of eventosTramosBloqueo) {
      const ini = et.tramoruta.idEstacionInicio;
      const fin = et.tramoruta.idEstacionFin;
      const clave = parCanonico(ini, fin);
      if (vistos.has(clave)) continue;
      vistos.add(clave);
      const a = et.tramoruta.EstacionInicio;
      const b = et.tramoruta.EstacionFin;
      tramosBloqueados.push({
        idEventoTramo: et.idEventoTramo,
        tipoEvento: et.eventos.tipo,
        desde: [Number(a.lat), Number(a.lon)],
        hasta: [Number(b.lat), Number(b.lon)]
      });
    }

    res.json({
      estaciones: estaciones.map(e => ({
        idEstacion: e.idEstacion,
        NombreEstacion: e.NombreEstacion,
        lat: Number(e.lat),
        lon: Number(e.lon),
        Accesible: e.Accesible
      })),
      recorridos,
      tramosBloqueados
    });
  } catch (error) {
    console.error("Error al obtener datos del mapa:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};