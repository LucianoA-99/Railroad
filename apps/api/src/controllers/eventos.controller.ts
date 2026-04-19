import { Request, Response } from 'express';
import type { Prisma } from '../../../../packages/database/generated/prisma';
import { prisma } from '../lib/prisma';
import { invalidarCachesEstaciones } from '../services/pathfinding';
import { simulacionService } from '../services/simuladorTick.instance';

type Tx = Prisma.TransactionClient;

const includeEventoCompleto = {
  eventotramo: {
    include: {
      tramoruta: {
        include: {
          rutas: true,
          EstacionInicio: true,
          EstacionFin: true
        }
      }
    }
  }
} as const;

function serializeTramoEtiqueta(et: {
  idEventoTramo: number;
  idTramo: number;
  bloqueaPaso: boolean;
  tramoruta: {
    idTramoRuta: number;
    ordenTramo: number;
    rutas: { NombreRuta: string };
    EstacionInicio: { NombreEstacion: string };
    EstacionFin: { NombreEstacion: string };
  } | null;
}) {
  const t = et.tramoruta;
  const etiqueta =
    t != null
      ? `${t.rutas.NombreRuta} · ${t.EstacionInicio.NombreEstacion} → ${t.EstacionFin.NombreEstacion}`
      : `Tramo id ${et.idTramo} (referencia incompleta)`;
  return {
    idEventoTramo: et.idEventoTramo,
    idTramo: et.idTramo,
    bloqueaPaso: et.bloqueaPaso,
    etiqueta
  };
}

function serializeEvento(
  e: {
    idEventos: number;
    tipo: string;
    descripcion: string | null;
    fechainicio: Date;
    fechafin: Date | null;
    severidad: number;
    factorRetraso: unknown | null;
    eventotramo: {
      idEventoTramo: number;
      idTramo: number;
      bloqueaPaso: boolean;
      tramoruta: {
        idTramoRuta: number;
        ordenTramo: number;
        rutas: { NombreRuta: string };
        EstacionInicio: { NombreEstacion: string };
        EstacionFin: { NombreEstacion: string };
      } | null;
    }[];
  }
) {
  const lista = Array.isArray(e.eventotramo) ? e.eventotramo : [];
  return {
    idEventos: e.idEventos,
    tipo: e.tipo,
    descripcion: e.descripcion,
    fechainicio: e.fechainicio.toISOString(),
    fechafin: e.fechafin ? e.fechafin.toISOString() : null,
    severidad: e.severidad,
    factorRetraso: e.factorRetraso != null ? Number(e.factorRetraso) : null,
    tramos: lista.map(serializeTramoEtiqueta)
  };
}

async function validarIdsTramos(tx: Tx, ids: number[]) {
  if (ids.length === 0) return;
  const uniq = [...new Set(ids)];
  const n = await tx.tramoruta.count({
    where: { idTramoRuta: { in: uniq } }
  });
  if (n !== uniq.length) {
    throw Object.assign(new Error('Algún id de tramo no existe'), { code: 'INVALID_TRAMO' });
  }
}

async function reemplazarEventoTramos(tx: Tx, idEvento: number, tramos: { idTramo: number; bloqueaPaso?: boolean }[]) {
  await tx.eventotramo.deleteMany({ where: { idEvento } });
  for (const t of tramos) {
    await tx.eventotramo.create({
      data: {
        idEvento,
        idTramo: t.idTramo,
        bloqueaPaso: t.bloqueaPaso !== false
      }
    });
  }
}

function refrescarGrafo() {
  invalidarCachesEstaciones();
}

export class EventosController {
  /** Catálogo de tramos para armar el evento (debe ir antes de GET /:id). */
  static async listTramosCatalogo(req: Request, res: Response) {
    try {
      const rows = await prisma.tramoruta.findMany({
        orderBy: [{ idRuta: 'asc' }, { ordenTramo: 'asc' }],
        include: {
          rutas: true,
          EstacionInicio: true,
          EstacionFin: true
        }
      });
      return res.json(
        rows.map(r => ({
          idTramoRuta: r.idTramoRuta,
          idRuta: r.idRuta,
          NombreRuta: r.rutas.NombreRuta,
          ordenTramo: r.ordenTramo,
          origen: r.EstacionInicio.NombreEstacion,
          destino: r.EstacionFin.NombreEstacion,
          distancia_km: Number(r.distancia_km)
        }))
      );
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Error al obtener tramos' });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const rows = await prisma.eventos.findMany({
        orderBy: { fechainicio: 'desc' },
        include: includeEventoCompleto
      });
      return res.json(rows.map(serializeEvento));
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Error al obtener eventos' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) return res.status(400).json({ error: 'Id inválido' });

      const row = await prisma.eventos.findUnique({
        where: { idEventos: id },
        include: includeEventoCompleto
      });
      if (!row) return res.status(404).json({ error: 'Evento no encontrado' });
      return res.json(serializeEvento(row));
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Error al obtener el evento' });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const body = req.body as {
        tipo?: string;
        descripcion?: string | null;
        fechainicio?: string;
        fechafin?: string | null;
        severidad?: number;
        factorRetraso?: number | string | null;
        tramos?: { idTramo: number; bloqueaPaso?: boolean }[];
      };

      if (!body.tipo || !String(body.tipo).trim()) {
        return res.status(400).json({ error: 'El tipo es obligatorio' });
      }
      if (!body.fechainicio) {
        return res.status(400).json({ error: 'fechainicio es obligatorio' });
      }

      const fechainicio = new Date(body.fechainicio);
      if (Number.isNaN(fechainicio.getTime())) {
        return res.status(400).json({ error: 'fechainicio no es una fecha válida' });
      }

      let fechafin: Date | null = null;
      if (body.fechafin != null && body.fechafin !== '') {
        fechafin = new Date(body.fechafin);
        if (Number.isNaN(fechafin.getTime())) {
          return res.status(400).json({ error: 'fechafin no es una fecha válida' });
        }
        if (fechafin < fechainicio) {
          return res.status(400).json({ error: 'fechafin debe ser posterior a fechainicio' });
        }
      }

      const tramos = Array.isArray(body.tramos) ? body.tramos : [];
      const idsTramos = tramos.map(t => t.idTramo);
      if (new Set(idsTramos).size !== idsTramos.length) {
        return res.status(400).json({ error: 'No puede haber tramos duplicados en el mismo evento' });
      }

      const severidad = body.severidad != null ? Number(body.severidad) : 1;
      if (severidad < 1 || severidad > 255) {
        return res.status(400).json({ error: 'severidad debe estar entre 1 y 255' });
      }

      let factor: number | undefined;
      if (body.factorRetraso != null && String(body.factorRetraso).trim() !== '') {
        factor = Number(body.factorRetraso);
        if (Number.isNaN(factor) || factor <= 0) {
          return res.status(400).json({ error: 'factorRetraso debe ser un número positivo' });
        }
      }

      const creado = await prisma.$transaction(async tx => {
        await validarIdsTramos(tx, idsTramos);

        const ev = await tx.eventos.create({
          data: {
            tipo: String(body.tipo).trim(),
            descripcion: body.descripcion != null ? String(body.descripcion) : null,
            fechainicio,
            fechafin,
            severidad,
            ...(factor !== undefined ? { factorRetraso: factor } : {})
          }
        });

        if (tramos.length > 0) {
          await reemplazarEventoTramos(tx, ev.idEventos, tramos);
        }

        return tx.eventos.findUniqueOrThrow({
          where: { idEventos: ev.idEventos },
          include: includeEventoCompleto
        });
      });

      refrescarGrafo();
      try {
        await simulacionService.reaccionarABloqueosTrasCambioEventos();
      } catch (e) {
        console.warn('No se pudo reubicar trenes tras crear evento:', e);
      }
      return res.status(201).json(serializeEvento(creado));
    } catch (error: any) {
      if (error.code === 'INVALID_TRAMO') {
        return res.status(400).json({ error: error.message });
      }
      console.error(error);
      return res.status(500).json({ error: 'Error al crear evento' });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) return res.status(400).json({ error: 'Id inválido' });

      const body = req.body as {
        tipo?: string;
        descripcion?: string | null;
        fechainicio?: string;
        fechafin?: string | null;
        severidad?: number;
        factorRetraso?: number | string | null;
        tramos?: { idTramo: number; bloqueaPaso?: boolean }[] | null;
      };

      const existente = await prisma.eventos.findUnique({ where: { idEventos: id } });
      if (!existente) return res.status(404).json({ error: 'Evento no encontrado' });

      const data: {
        tipo?: string;
        descripcion?: string | null;
        fechainicio?: Date;
        fechafin?: Date | null;
        severidad?: number;
        factorRetraso?: number | null;
      } = {};

      if (body.tipo !== undefined) data.tipo = String(body.tipo).trim();
      if (body.descripcion !== undefined) {
        data.descripcion = body.descripcion == null || body.descripcion === '' ? null : String(body.descripcion);
      }
      if (body.fechainicio !== undefined) {
        const fi = new Date(body.fechainicio);
        if (Number.isNaN(fi.getTime())) {
          return res.status(400).json({ error: 'fechainicio no es una fecha válida' });
        }
        data.fechainicio = fi;
      }
      if (body.fechafin !== undefined) {
        if (body.fechafin === null || body.fechafin === '') {
          data.fechafin = null;
        } else {
          const ff = new Date(body.fechafin);
          if (Number.isNaN(ff.getTime())) {
            return res.status(400).json({ error: 'fechafin no es una fecha válida' });
          }
          data.fechafin = ff;
        }
      }
      if (body.severidad !== undefined) {
        const s = Number(body.severidad);
        if (s < 1 || s > 255) return res.status(400).json({ error: 'severidad debe estar entre 1 y 255' });
        data.severidad = s;
      }
      if (body.factorRetraso !== undefined) {
        if (body.factorRetraso === null || String(body.factorRetraso).trim() === '') {
          data.factorRetraso = null;
        } else {
          const f = Number(body.factorRetraso);
          if (Number.isNaN(f) || f <= 0) {
            return res.status(400).json({ error: 'factorRetraso debe ser un número positivo' });
          }
          data.factorRetraso = f;
        }
      }

      const fiFinal = data.fechainicio ?? existente.fechainicio;
      const ffFinal = data.fechafin !== undefined ? data.fechafin : existente.fechafin;
      if (ffFinal && ffFinal < fiFinal) {
        return res.status(400).json({ error: 'fechafin debe ser posterior a fechainicio' });
      }

      const actualizado = await prisma.$transaction(async tx => {
        if (body.tramos !== undefined && body.tramos !== null) {
          const tramos = body.tramos;
          const idsTramos = tramos.map(t => t.idTramo);
          if (new Set(idsTramos).size !== idsTramos.length) {
            throw Object.assign(new Error('No puede haber tramos duplicados'), { code: 'DUP_TRAMO' });
          }
          await validarIdsTramos(tx, idsTramos);
        }

        if (Object.keys(data).length > 0) {
          await tx.eventos.update({
            where: { idEventos: id },
            data
          });
        }

        if (body.tramos !== undefined && body.tramos !== null) {
          await reemplazarEventoTramos(tx, id, body.tramos);
        }

        return tx.eventos.findUniqueOrThrow({
          where: { idEventos: id },
          include: includeEventoCompleto
        });
      });

      refrescarGrafo();
      try {
        await simulacionService.reaccionarABloqueosTrasCambioEventos();
      } catch (e) {
        console.warn('No se pudo reubicar trenes tras actualizar evento:', e);
      }
      return res.json(serializeEvento(actualizado));
    } catch (error: any) {
      if (error.code === 'INVALID_TRAMO' || error.code === 'DUP_TRAMO') {
        return res.status(400).json({ error: error.message });
      }
      console.error(error);
      return res.status(500).json({ error: 'Error al actualizar evento' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) return res.status(400).json({ error: 'Id inválido' });

      await prisma.eventos.delete({
        where: { idEventos: id }
      });

      refrescarGrafo();
      try {
        await simulacionService.reaccionarABloqueosTrasCambioEventos();
      } catch (e) {
        console.warn('No se pudo reubicar trenes tras eliminar evento:', e);
      }
      return res.json({ message: 'Evento eliminado correctamente' });
    } catch (error: any) {
      if (error.code === 'P2025') return res.status(404).json({ error: 'Evento no encontrado' });
      console.error(error);
      return res.status(500).json({ error: 'Error al eliminar evento' });
    }
  }
}
