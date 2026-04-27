import { Request, Response } from 'express';
import type { Prisma } from '../../../../packages/database/generated/prisma';
import { prisma } from '../lib/prisma';
import { calcularDistancia } from '../../../../packages/database/cjs/geoUtils';
import { simulacionService } from '../services/simuladorTick.instance';
import { invalidarCachesEstaciones } from '../services/pathfinding';

type Tx = Prisma.TransactionClient;

async function syncRutaEstacionesYTramos(tx: Tx, idRuta: number, idEstaciones: number[]) {
  if (idEstaciones.length < 2) {
    throw Object.assign(new Error('Se requieren al menos 2 estaciones'), { code: 'MIN_STATIONS' });
  }
  const uniq = new Set(idEstaciones);
  if (uniq.size !== idEstaciones.length) {
    throw Object.assign(new Error('No puede haber estaciones duplicadas en la ruta'), {
      code: 'DUPLICATE_STATION'
    });
  }

  const estacionRows = await tx.estaciones.findMany({
    where: { idEstacion: { in: idEstaciones } }
  });
  if (estacionRows.length !== idEstaciones.length) {
    throw Object.assign(new Error('Algún id de estación no existe'), { code: 'INVALID_STATION_ID' });
  }

  const byId = new Map(estacionRows.map(e => [e.idEstacion, e]));

  await tx.rutaestacion.deleteMany({ where: { idRuta } });
  await tx.tramoruta.deleteMany({ where: { idRuta } });

  for (let i = 0; i < idEstaciones.length; i++) {
    await tx.rutaestacion.create({
      data: {
        idRuta,
        idEstacion: idEstaciones[i],
        Orden: i + 1
      }
    });
  }

  for (let i = 0; i < idEstaciones.length - 1; i++) {
    const a = byId.get(idEstaciones[i])!;
    const b = byId.get(idEstaciones[i + 1])!;
    const dist = calcularDistancia(Number(a.lat), Number(a.lon), Number(b.lat), Number(b.lon));
    await tx.tramoruta.create({
      data: {
        idRuta,
        idEstacionInicio: idEstaciones[i],
        idEstacionFin: idEstaciones[i + 1],
        distancia_km: dist,
        ordenTramo: i + 1
      }
    });
  }
}

function serializeRuta(r: {
  idRutas: number;
  NombreRuta: string;
  rutaestacion: {
    Orden: number;
    idEstacion: number;
    estaciones: { NombreEstacion: string };
  }[];
}) {
  return {
    idRutas: r.idRutas,
    NombreRuta: r.NombreRuta,
    estaciones: r.rutaestacion.map(re => ({
      idEstacion: re.idEstacion,
      NombreEstacion: re.estaciones.NombreEstacion,
      Orden: re.Orden
    }))
  };
}

async function refrescarSimulacionTrasRuta() {
  invalidarCachesEstaciones();
  await simulacionService.inicializarTrenes();
}

export class RutasController {
  static async getAll(req: Request, res: Response) {
    try {
      const rows = await prisma.rutas.findMany({
        orderBy: { NombreRuta: 'asc' },
        include: {
          rutaestacion: {
            orderBy: { Orden: 'asc' },
            include: { estaciones: true }
          }
        }
      });
      return res.json(rows.map(serializeRuta));
    } catch (error) {
      return res.status(500).json({ error: 'Error al obtener rutas' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const row = await prisma.rutas.findUnique({
        where: { idRutas: Number(id) },
        include: {
          rutaestacion: {
            orderBy: { Orden: 'asc' },
            include: { estaciones: true }
          }
        }
      });
      if (!row) return res.status(404).json({ error: 'Ruta no encontrada' });
      return res.json(serializeRuta(row));
    } catch (error) {
      return res.status(500).json({ error: 'Error al obtener la ruta' });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { NombreRuta, idEstaciones } = req.body as {
        NombreRuta?: string;
        idEstaciones?: number[];
      };

      if (!NombreRuta || !String(NombreRuta).trim()) {
        return res.status(400).json({ error: 'NombreRuta es obligatorio' });
      }

      const ids = Array.isArray(idEstaciones) ? idEstaciones.map(Number) : [];
      if (ids.length === 1) {
        return res.status(400).json({ error: 'Si indicás estaciones, deben ser al menos 2' });
      }

      let nuevoIdRuta = 0;
      await prisma.$transaction(async tx => {
        const ruta = await tx.rutas.create({
          data: { NombreRuta: String(NombreRuta).trim() }
        });
        nuevoIdRuta = ruta.idRutas;
        if (ids.length > 0) {
          await syncRutaEstacionesYTramos(tx, ruta.idRutas, ids);
        }
      });

      const creada = await prisma.rutas.findUniqueOrThrow({
        where: { idRutas: nuevoIdRuta },
        include: {
          rutaestacion: {
            orderBy: { Orden: 'asc' },
            include: { estaciones: true }
          }
        }
      });

      await refrescarSimulacionTrasRuta();
      return res.status(201).json(serializeRuta(creada));
    } catch (error: any) {
      if (error.code === 'MIN_STATIONS') {
        return res.status(400).json({ error: error.message });
      }
      if (error.code === 'DUPLICATE_STATION' || error.code === 'INVALID_STATION_ID') {
        return res.status(400).json({ error: error.message });
      }
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Ya existe una ruta con ese nombre' });
      }
      return res.status(500).json({ error: 'Error al crear ruta' });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { NombreRuta, idEstaciones } = req.body as {
        NombreRuta?: string;
        idEstaciones?: number[];
      };

      const idRuta = Number(id);

      await prisma.$transaction(async tx => {
        if (NombreRuta !== undefined) {
          await tx.rutas.update({
            where: { idRutas: idRuta },
            data: { NombreRuta: String(NombreRuta).trim() }
          });
        }

        if (idEstaciones !== undefined) {
          const ids = Array.isArray(idEstaciones) ? idEstaciones.map(Number) : [];
          if (ids.length === 1) {
            throw Object.assign(new Error('Si indicás estaciones, deben ser al menos 2'), {
              code: 'MIN_STATIONS'
            });
          }
          if (ids.length > 0) {
            await syncRutaEstacionesYTramos(tx, idRuta, ids);
          } else {
            await tx.rutaestacion.deleteMany({ where: { idRuta } });
            await tx.tramoruta.deleteMany({ where: { idRuta } });
          }
        }
      });

      const actualizada = await prisma.rutas.findUnique({
        where: { idRutas: idRuta },
        include: {
          rutaestacion: {
            orderBy: { Orden: 'asc' },
            include: { estaciones: true }
          }
        }
      });

      if (!actualizada) return res.status(404).json({ error: 'Ruta no encontrada' });

      await refrescarSimulacionTrasRuta();
      return res.json(serializeRuta(actualizada));
    } catch (error: any) {
      if (error.code === 'P2025') return res.status(404).json({ error: 'Ruta no encontrada' });
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Ya existe una ruta con ese nombre' });
      }
      if (error.code === 'MIN_STATIONS' || error.code === 'DUPLICATE_STATION' || error.code === 'INVALID_STATION_ID') {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ error: 'Error al actualizar ruta' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.rutas.delete({
        where: { idRutas: Number(id) }
      });

      await refrescarSimulacionTrasRuta();
      return res.json({ message: 'Ruta eliminada correctamente' });
    } catch (error: any) {
      if (error.code === 'P2025') return res.status(404).json({ error: 'Ruta no encontrada' });
      if (error.code === 'P2003') {
        return res.status(400).json({
          error: 'No se puede eliminar: hay trenes u otros registros asociados a esta ruta'
        });
      }
      return res.status(500).json({ error: 'Error al eliminar ruta' });
    }
  }
}
