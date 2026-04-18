import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { simulacionService } from '../services/simuladorTick.instance';
import { invalidarCachesEstaciones } from '../services/pathfinding';

function serializeEstacion(e: {
  idEstacion: number;
  NombreEstacion: string;
  lat: unknown;
  lon: unknown;
  Accesible: boolean;
}) {
  return {
    idEstacion: e.idEstacion,
    NombreEstacion: e.NombreEstacion,
    lat: Number(e.lat),
    lon: Number(e.lon),
    Accesible: e.Accesible
  };
}

async function refrescarTrasCambio() {
  await simulacionService.recargarCacheEstaciones();
  invalidarCachesEstaciones();
}

export class EstacionesController {
  static async getAll(req: Request, res: Response) {
    try {
      const rows = await prisma.estaciones.findMany({
        orderBy: { NombreEstacion: 'asc' }
      });
      return res.json(rows.map(serializeEstacion));
    } catch (error) {
      return res.status(500).json({ error: 'Error al obtener estaciones' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const row = await prisma.estaciones.findUnique({
        where: { idEstacion: Number(id) }
      });
      if (!row) return res.status(404).json({ error: 'Estación no encontrada' });
      return res.json(serializeEstacion(row));
    } catch (error) {
      return res.status(500).json({ error: 'Error al obtener la estación' });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { NombreEstacion, lat, lon, Accesible } = req.body;

      if (!NombreEstacion || lat === undefined || lon === undefined) {
        return res.status(400).json({ error: 'NombreEstacion, lat y lon son obligatorios' });
      }

      const creada = await prisma.estaciones.create({
        data: {
          NombreEstacion: String(NombreEstacion).trim(),
          lat: Number(lat),
          lon: Number(lon),
          Accesible: Boolean(Accesible)
        }
      });

      try {
        await refrescarTrasCambio();
      } catch (e) {
        console.warn('refrescarTrasCambio tras crear estación:', e);
      }
      return res.status(201).json(serializeEstacion(creada));
    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Ya existe una estación con ese nombre' });
      }
      return res.status(500).json({ error: 'Error al crear estación' });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { NombreEstacion, lat, lon, Accesible } = req.body;

      const data: {
        NombreEstacion?: string;
        lat?: number;
        lon?: number;
        Accesible?: boolean;
      } = {};

      if (NombreEstacion !== undefined) data.NombreEstacion = String(NombreEstacion).trim();
      if (lat !== undefined) {
        const n = Number(lat);
        if (!Number.isFinite(n)) {
          return res.status(400).json({ error: 'lat debe ser un número válido' });
        }
        data.lat = n;
      }
      if (lon !== undefined) {
        const n = Number(lon);
        if (!Number.isFinite(n)) {
          return res.status(400).json({ error: 'lon debe ser un número válido' });
        }
        data.lon = n;
      }
      if (Accesible !== undefined) data.Accesible = Boolean(Accesible);

      if (Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'No hay campos para actualizar' });
      }

      const actualizada = await prisma.estaciones.update({
        where: { idEstacion: Number(id) },
        data
      });

      try {
        await refrescarTrasCambio();
      } catch (e) {
        console.warn('refrescarTrasCambio tras actualizar estación:', e);
      }
      return res.json(serializeEstacion(actualizada));
    } catch (error: any) {
      if (error.code === 'P2025') return res.status(404).json({ error: 'Estación no encontrada' });
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Ya existe una estación con ese nombre' });
      }
      return res.status(500).json({ error: 'Error al actualizar estación' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.estaciones.delete({
        where: { idEstacion: Number(id) }
      });

      try {
        await refrescarTrasCambio();
      } catch (e) {
        console.warn('refrescarTrasCambio tras eliminar estación:', e);
      }
      return res.json({ message: 'Estación eliminada correctamente' });
    } catch (error: any) {
      if (error.code === 'P2025') return res.status(404).json({ error: 'Estación no encontrada' });
      if (error.code === 'P2003') {
        return res.status(400).json({
          error: 'No se puede eliminar: la estación está referenciada por rutas u otros registros'
        });
      }
      return res.status(500).json({ error: 'Error al eliminar estación' });
    }
  }
}
