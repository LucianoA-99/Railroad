import { Request, Response } from 'express';
import type { Prisma } from '../../../../packages/database/generated/prisma';
import { prisma } from '../lib/prisma';
import { simulacionService } from '../services/simuladorTick.instance';
import { calcularDistancia } from '../../../../packages/database/cjs/geoUtils';

/** If the train is closer than this to the destination point (km), treat as “already at destination” even when `estacionActualId` is wrong. */
const UMBRAL_KM_YA_EN_DESTINO = 0.75;

function readDestinationStationIdInput(body: {
  destinoEstacionId?: number | string | null;
  destinationStationId?: number | string | null;
}): number | string | null | undefined {
  return body.destinationStationId ?? body.destinoEstacionId;
}

export class TrenesController {
  /** When stopping the train, closes the open route assignment (fechafin null) so it can be deleted later. */
  private static async cerrarRutaActivaSiStopped(tx: Prisma.TransactionClient, trenId: number) {
    await tx.trenruta.updateMany({
      where: { idTren: trenId, fechafin: null },
      data: { fechafin: new Date() }
    });
  }

  private static normalizarNombreEstacion(nombre: string): string {
    return nombre.trim().replace(/\s+/g, ' ').toLowerCase();
  }

  /**
   * "Montevideo" station by name: prefer the one whose name contains "Central" (e.g. Montevideo Central)
   * so we do not use an arbitrary `findFirst` when several stations include "Montevideo".
   */
  private static async resolverEstacionNombreMontevideo(): Promise<
    Prisma.estacionesGetPayload<{
      select: { idEstacion: true; NombreEstacion: true; lat: true; lon: true };
    }> | null
  > {
    const todas = await prisma.estaciones.findMany({
      select: { idEstacion: true, NombreEstacion: true, lat: true, lon: true }
    });
    const cand = todas.filter(e => e.NombreEstacion.toLowerCase().includes('montevideo'));
    if (cand.length === 0) return null;
    const central = cand.find(e => e.NombreEstacion.toLowerCase().includes('central'));
    if (central) return central;
    return cand.slice().sort((a, b) => a.NombreEstacion.localeCompare(b.NombreEstacion, 'es'))[0];
  }

  /**
   * When the train is already stopped at the destination station (current position), return a message for the client.
   * Matches by id, normalized name, or geographic proximity (fixes out-of-sync `estacionActualId`).
   */
  private static async mensajeSiTrenYaEnEstacionDestino(
    trenId: number,
    destinoEstacionId: number
  ): Promise<string | null> {
    const tren = await prisma.trenes.findUnique({
      where: { idTren: trenId },
      select: {
        Nombre: true,
        posiciontren_actual: { select: { estacionActualId: true, lat: true, lon: true } }
      }
    });
    const estDest = await prisma.estaciones.findUnique({
      where: { idEstacion: destinoEstacionId },
      select: { NombreEstacion: true, lat: true, lon: true }
    });
    if (!tren?.posiciontren_actual || !estDest) return null;

    const pos = tren.posiciontren_actual;
    const idActual = pos.estacionActualId;
    if (idActual === destinoEstacionId) {
      return `${tren.Nombre} (#${trenId}) is already at ${estDest.NombreEstacion}.`;
    }

    const latP = Number(pos.lat);
    const lonP = Number(pos.lon);
    if (
      Number.isFinite(latP) &&
      Number.isFinite(lonP) &&
      estDest.lat != null &&
      estDest.lon != null
    ) {
      const dKm = calcularDistancia(latP, lonP, Number(estDest.lat), Number(estDest.lon));
      if (dKm <= UMBRAL_KM_YA_EN_DESTINO) {
        return `${tren.Nombre} (#${trenId}) is already at ${estDest.NombreEstacion} (position matches destination).`;
      }
    }

    const estActual = await prisma.estaciones.findUnique({
      where: { idEstacion: idActual },
      select: { NombreEstacion: true }
    });
    if (
      estActual &&
      TrenesController.normalizarNombreEstacion(estActual.NombreEstacion) ===
        TrenesController.normalizarNombreEstacion(estDest.NombreEstacion)
    ) {
      return `${tren.Nombre} (#${trenId}) is already at ${estDest.NombreEstacion}.`;
    }
    return null;
  }

  private static serializeTrenAdmin(t: {
    idTren: number;
    Nombre: string;
    VelocidadKmh: number;
    Estado: string;
    posiciontren_actual: {
      lat: unknown;
      lon: unknown;
      progreso: number;
      estacionActualId: number;
      siguienteEstacionId: number | null;
    } | null;
    trenruta?: { rutas: { idRutas: number; NombreRuta: string } | null }[];
  }) {
    const rutaActiva = t.trenruta?.[0]?.rutas ?? null;
    return {
      idTren: t.idTren,
      Nombre: t.Nombre,
      VelocidadKmh: t.VelocidadKmh,
      Estado: t.Estado,
      posicion: t.posiciontren_actual
        ? {
            lat: Number(t.posiciontren_actual.lat),
            lon: Number(t.posiciontren_actual.lon),
            progreso: Number(t.posiciontren_actual.progreso),
            estacionActualId: t.posiciontren_actual.estacionActualId,
            siguienteEstacionId: t.posiciontren_actual.siguienteEstacionId
          }
        : null,
      rutaActiva: rutaActiva
        ? { idRutas: rutaActiva.idRutas, NombreRuta: rutaActiva.NombreRuta }
        : null
    };
  }

  /** Flat list for admin CRUD. */
  static async listForAdmin(req: Request, res: Response) {
    try {
      const rows = await prisma.trenes.findMany({
        orderBy: { idTren: 'asc' },
        include: {
          posiciontren_actual: true,
          trenruta: {
            where: { fechafin: null },
            take: 1,
            include: { rutas: true }
          }
        }
      });
      return res.json(rows.map(TrenesController.serializeTrenAdmin));
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Could not load trains' });
    }
  }

  static async getByIdAdmin(req: Request, res: Response) {
    try {
      const idTren = Number(req.params.id);
      const row = await prisma.trenes.findUnique({
        where: { idTren },
        include: {
          posiciontren_actual: true,
          trenruta: {
            where: { fechafin: null },
            take: 1,
            include: { rutas: true }
          }
        }
      });
      if (!row) return res.status(404).json({ error: 'Train not found' });
      return res.json(TrenesController.serializeTrenAdmin(row));
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Could not load train' });
    }
  }

  static async getAll(req: Request, res: Response) {
    // Accessible by Admin and Observer (default on routes)
    try {
      const trenes = await prisma.trenes.findMany({
        select: {
          idTren: true,
          Nombre: true,
          VelocidadKmh: true,
          Estado: true
        }
      });
      return res.json({ trenes });
    } catch (error) {
      return res.status(500).json({ error: 'Could not load trains' });
    }
  }

static async getConEstado(req: Request, res: Response) {
    try {
      const trenes = await prisma.trenes.findMany({
        select: { idTren: true, Nombre: true, VelocidadKmh: true, Estado: true }
      });

      const estadosSim = simulacionService.getEstado();
      const estadoMap = new Map(estadosSim.map(e => [e.trenId, e]));

      const posiciones = await prisma.posiciontren_actual.findMany();
      const posMap = new Map(posiciones.map(p => [p.idTren, p]));

      const resultado = trenes.map(tren => {
        const sim = estadoMap.get(tren.idTren);
        const pos = posMap.get(tren.idTren);
        const estaCorriendo = tren.Estado === "RUNNING";
        const progresoDb = pos != null ? Number(pos.progreso) : 0;

        return {
          idTren: tren.idTren,
          Nombre: tren.Nombre,
          Estado: tren.Estado,
          /** Always the DB-configured value (previously showed 0 when not RUNNING so PATCH looked broken). */
          VelocidadKmh: tren.VelocidadKmh,

          posicion: {
            lat: pos?.lat ?? null,
            lon: pos?.lon ?? null,
            progreso: sim != null ? sim.progreso : progresoDb
          },

          direccion: estaCorriendo && sim ? {
            desdeEstacionId: sim.origen,
            haciaEstacionId: sim.siguiente,
            destinoFinalId: sim.destino
          } : null
        };
      });

      return res.json({ trenes: resultado });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Could not load train state with direction' });
    }
  }


  static async create(req: Request, res: Response) {
    try {
      const { Nombre, VelocidadKmh, idEstacionInicial } = req.body;

      if (!Nombre) {
        return res.status(400).json({ error: 'Name is required' });
      }

      let base:
        | Awaited<ReturnType<typeof prisma.estaciones.findUnique>>
        | Prisma.estacionesGetPayload<{
            select: { idEstacion: true; NombreEstacion: true; lat: true; lon: true };
          }>
        | null = null;

      if (idEstacionInicial != null && idEstacionInicial !== '') {
        base = await prisma.estaciones.findUnique({
          where: { idEstacion: Number(idEstacionInicial) }
        });
      } else {
        base = await TrenesController.resolverEstacionNombreMontevideo();
      }

      if (!base) {
        return res.status(404).json({
          error:
            idEstacionInicial != null
              ? 'The specified initial station does not exist'
              : 'Montevideo base station was not found in the database'
        });
      }

      const nuevoTren = await prisma.trenes.create({
        data: {
          Nombre,
          VelocidadKmh: VelocidadKmh != null ? Number(VelocidadKmh) : 0,
          Estado: 'STOPPED',
          posiciontren_actual: {
            create: {
              lat: base.lat,
              lon: base.lon,
              progreso: 0,
              estacionActualId: base.idEstacion,
              siguienteEstacionId: null
            }
          }
        },
        include: {
          posiciontren_actual: true,
          trenruta: {
            where: { fechafin: null },
            take: 1,
            include: { rutas: true }
          }
        }
      });

      return res.status(201).json(TrenesController.serializeTrenAdmin(nuevoTren));
    } catch (error: any) {
      console.error('Detailed error while creating train:', error);
      return res.status(500).json({
        error: 'Internal error',
        details: error.message
      });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const trenId = Number(id);

      const trenExistente = await prisma.trenes.findUnique({
        where: { idTren: trenId }
      });

      if (!trenExistente) {
        return res.status(404).json({ error: 'Train not found' });
      }

      const body = req.body as {
        Nombre?: string;
        nombre?: string;
        VelocidadKmh?: number;
        velocidadKmh?: number;
        Estado?: string;
        estado?: string;
      };

      const nombreVal = body.Nombre ?? body.nombre;
      const estadoVal = body.Estado ?? body.estado;
      const velocidadIn = body.VelocidadKmh ?? body.velocidadKmh;

      const data: {
        Nombre?: string;
        VelocidadKmh?: number;
        Estado?: string;
      } = {};

      if (nombreVal !== undefined) data.Nombre = String(nombreVal);
      if (velocidadIn !== undefined) {
        const v = Number(velocidadIn);
        if (!Number.isFinite(v) || v < 0) {
          return res.status(400).json({ error: 'VelocidadKmh must be a number >= 0' });
        }
        data.VelocidadKmh = Math.trunc(v);
      }
      if (estadoVal !== undefined) {
        if (!['RUNNING', 'PAUSED', 'STOPPED'].includes(estadoVal)) {
          return res.status(400).json({ error: 'Invalid state. Use RUNNING, PAUSED, or STOPPED' });
        }
        data.Estado = estadoVal;
      }

      if (Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'No fields to update' });
      }

      const trenActualizado = await prisma.$transaction(async tx => {
        const updated = await tx.trenes.update({
          where: { idTren: trenId },
          data
        });
        if (data.Estado === 'STOPPED') {
          await TrenesController.cerrarRutaActivaSiStopped(tx, trenId);
        }
        return updated;
      });

      if (data.Estado === 'RUNNING') {
        await simulacionService.inicializarTrenes();
      } else if (data.Estado !== undefined) {
        simulacionService.eliminarTrenDeMemoria(trenId);
      } else if (data.VelocidadKmh !== undefined && trenExistente.Estado === 'RUNNING') {
        await simulacionService.inicializarTrenes();
      }

      const row = await prisma.trenes.findUnique({
        where: { idTren: trenId },
        include: {
          posiciontren_actual: true,
          trenruta: {
            where: { fechafin: null },
            take: 1,
            include: { rutas: true }
          }
        }
      });

      return res.json(row ? TrenesController.serializeTrenAdmin(row) : trenActualizado);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Could not update train' });
    }
  }

  static async updateEstado(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { estado } = req.body;
      const trenId = Number(id);

      if (!estado) {
        return res.status(400).json({ error: 'The "estado" field is required in the body' });
      }

      // Validate allowed states
      if (!['RUNNING', 'PAUSED', 'STOPPED'].includes(estado)) {
        return res.status(400).json({ error: 'Invalid state. Use RUNNING, PAUSED, or STOPPED' });
      }

      // Ensure the train exists before changing state
      const trenExistente = await prisma.trenes.findUnique({
        where: { idTren: trenId }
      });

      if (!trenExistente) {
        return res.status(404).json({ error: 'Train not found' });
      }

      const trenActualizado = await prisma.$transaction(async tx => {
        const updated = await tx.trenes.update({
          where: { idTren: trenId },
          data: { Estado: estado }
        });
        if (estado === 'STOPPED') {
          await TrenesController.cerrarRutaActivaSiStopped(tx, trenId);
        }
        return updated;
      });

      // Sync with simulation engine
      if (estado === "RUNNING") {
        await simulacionService.inicializarTrenes();
      } else {
        // PAUSED or STOPPED: remove from active memory to save CPU
        // When back to RUNNING, the simulator reloads it with current progress
        simulacionService.eliminarTrenDeMemoria(trenId);
      }

      return res.json({ message: `State updated to ${estado}`, tren: trenActualizado });
    } catch (error) {
      return res.status(500).json({ error: 'Could not update train state' });
    }
  }

static async delete(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const trenId = Number(id);
    const ahora = new Date();

    const tren = await prisma.trenes.findUnique({
      where: { idTren: trenId },
      include: {
        trenruta: {
          where: {
            fechainicio: { lte: ahora },
            OR: [
              { fechafin: null },
              { fechafin: { gte: ahora } }
            ]
          }
        }
      }
    });

    if (!tren) {
      return res.status(404).json({ error: 'Train not found.' });
    }

    if (tren.Estado === "RUNNING" || tren.trenruta.length > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete: the train has an active route at the moment.',
        detail: tren.Estado === "RUNNING" ? "Current state: moving" : "Current state: route assigned"
      });
    }


    await prisma.$transaction([
      prisma.posiciontren_actual.deleteMany({ where: { idTren: trenId } }),
      prisma.trenruta.deleteMany({ where: { idTren: trenId } }),
      prisma.trenes.delete({ where: { idTren: trenId } })
    ]);

    simulacionService.eliminarTrenDeMemoria(trenId);

    return res.json({ message: `Train ${trenId} removed from the fleet.` });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Could not process train deletion.' });
  }
}

  /**
   * `normal` mode: goal = line end; no teleport: keeps station/coords when position exists (only resets segment).
   * `inverso` mode: same rule (simulator moves train on graph to route start then toward the first station).
   * `hacia_destino` mode: goal = destinoPersonalizadoId (e.g. Montevideo); `rutaId` may be null (destination only, no route).
   */
  private static async ejecutarDespachoEnTx(
    tx: Prisma.TransactionClient,
    opts: {
      trenId: number;
      rutaId: number | null;
      modo: 'normal' | 'inverso' | 'hacia_destino';
      destinoPersonalizadoId: number | null;
    }
  ) {
    const { trenId, rutaId, modo, destinoPersonalizadoId } = opts;

    if ((modo === 'normal' || modo === 'inverso') && (rutaId == null || Number.isNaN(rutaId))) {
      throw new Error('This mode requires idRuta');
    }
    if (modo === 'hacia_destino' && destinoPersonalizadoId == null) {
      throw new Error('hacia_destino requires destinoPersonalizadoId');
    }

    let primera: { idEstacion: number; estaciones: { lat: unknown; lon: unknown } };
    let ultima: { idEstacion: number; estaciones: { lat: unknown; lon: unknown } };

    if (rutaId != null) {
      const rutaRows = await tx.rutas.findUnique({
        where: { idRutas: rutaId },
        include: {
          rutaestacion: { orderBy: { Orden: 'asc' }, include: { estaciones: true } }
        }
      });

      if (!rutaRows || rutaRows.rutaestacion.length === 0) {
        throw new Error('Route not found or empty');
      }

      const ord = rutaRows.rutaestacion;
      primera = ord[0];
      ultima = ord[ord.length - 1];
    } else {
      /**
       * Without `idRuta` only `hacia_destino` applies. Previously a fallback picked another `rutaestacion`
       * stop than the destination (e.g. Canelones) and the train spawned far from Montevideo.
       * Always anchor on the trip destination station.
       */
      const e = await tx.estaciones.findUnique({
        where: { idEstacion: destinoPersonalizadoId! },
        select: { idEstacion: true, lat: true, lon: true }
      });
      if (!e) throw new Error('Destination station does not exist');
      primera = { idEstacion: e.idEstacion, estaciones: { lat: e.lat, lon: e.lon } };
      ultima = primera;
    }

    const sentidoInverso = modo === 'inverso';
    const destPers = modo === 'hacia_destino' ? destinoPersonalizadoId : null;

    const rutaExistente = await tx.trenruta.findFirst({
      where: { idTren: trenId, fechafin: null }
    });

    const dataRuta: {
      idRuta: number | null;
      fechainicio: Date;
      sentidoInverso: boolean;
      destinoPersonalizadoId: number | null;
    } = {
      idRuta: rutaId,
      fechainicio: new Date(),
      sentidoInverso,
      destinoPersonalizadoId: destPers
    };

    if (rutaExistente) {
      await tx.trenruta.update({
        where: { idTrenRuta: rutaExistente.idTrenRuta },
        data: dataRuta
      });
    } else {
      await tx.trenruta.create({
        data: {
          idTren: trenId,
          ...dataRuta
        }
      });
    }

    const posExiste = await tx.posiciontren_actual.findUnique({
      where: { idTren: trenId }
    });

    if (modo === 'hacia_destino' && destPers != null) {
      if (posExiste) {
        await tx.posiciontren_actual.update({
          where: { idTren: trenId },
          data: { progreso: 0, siguienteEstacionId: null }
        });
      } else {
        await tx.posiciontren_actual.create({
          data: {
            idTren: trenId,
            estacionActualId: primera.idEstacion,
            lat: Number(primera.estaciones.lat),
            lon: Number(primera.estaciones.lon),
            progreso: 0,
            siguienteEstacionId: null
          }
        });
      }
    } else if (modo === 'inverso') {
      await tx.posiciontren_actual.upsert({
        where: { idTren: trenId },
        update: {
          progreso: 0,
          siguienteEstacionId: null
        },
        create: {
          idTren: trenId,
          estacionActualId: primera.idEstacion,
          lat: Number(primera.estaciones.lat),
          lon: Number(primera.estaciones.lon),
          progreso: 0,
          siguienteEstacionId: null
        }
      });
    } else {
      await tx.posiciontren_actual.upsert({
        where: { idTren: trenId },
        update: {
          progreso: 0,
          siguienteEstacionId: null
        },
        create: {
          idTren: trenId,
          estacionActualId: primera.idEstacion,
          lat: Number(primera.estaciones.lat),
          lon: Number(primera.estaciones.lon),
          progreso: 0,
          siguienteEstacionId: null
        }
      });
    }

    await tx.trenes.update({
      where: { idTren: trenId },
      data: { Estado: 'RUNNING', VelocidadKmh: 100 }
    });
  }

  static async despachar(req: Request, res: Response) {
    try {
      const body = req.body as {
        idTren?: number;
        idRuta?: number;
        sentidoInverso?: boolean;
        /** If true: destination = “Montevideo” station (by name) or `destinationStationId` / legacy `destinoEstacionId`. */
        haciaMontevideo?: boolean;
        destinoEstacionId?: number | string | null;
        destinationStationId?: number | string | null;
      };

      const trenId = Number(body.idTren);
      if (isNaN(trenId)) {
        return res.status(400).json({ error: 'Invalid ids', details: 'idTren must be a number.' });
      }

      /** `Boolean("false")` is true in JS; the front sometimes sends a string. */
      const quiereInverso = (() => {
        const v: unknown = body.sentidoInverso;
        if (v === true) return true;
        if (v === false || v == null) return false;
        if (v === 1) return true;
        if (v === 0) return false;
        if (typeof v === 'string') {
          const s = v.trim().toLowerCase();
          return s === 'true' || s === '1' || s === 'yes';
        }
        return false;
      })();
      const destinoRaw = readDestinationStationIdInput(body);
      const quiereHacia = Boolean(body.haciaMontevideo) || destinoRaw != null;

      if (quiereInverso && quiereHacia) {
        return res.status(400).json({
          error: 'Use only one option: reverse direction or custom destination (Montevideo), not both'
        });
      }

      let modo: 'normal' | 'inverso' | 'hacia_destino' = 'normal';
      let destinoPersonalizadoId: number | null = null;

      if (quiereHacia) {
        modo = 'hacia_destino';
        if (destinoRaw != null && String(destinoRaw).trim() !== '') {
          destinoPersonalizadoId = Number(destinoRaw);
          const existe = await prisma.estaciones.findUnique({
            where: { idEstacion: destinoPersonalizadoId }
          });
          if (!existe) {
            return res.status(400).json({ error: 'destinationStationId does not exist' });
          }
        } else {
          const mv = await TrenesController.resolverEstacionNombreMontevideo();
          if (!mv) {
            return res.status(400).json({
              error:
                'No station name contains "Montevideo". Create one or pass destinationStationId.'
            });
          }
          destinoPersonalizadoId = mv.idEstacion;
        }
      } else if (quiereInverso) {
        modo = 'inverso';
      }

      const rawRuta = body.idRuta;
      let rutaId: number | null = null;
      if (rawRuta !== undefined && rawRuta !== null && String(rawRuta).trim() !== '') {
        const n = Number(rawRuta);
        if (!Number.isFinite(n) || n < 1) {
          return res.status(400).json({ error: 'Invalid idRuta', details: 'Must be a route id >= 1.' });
        }
        rutaId = n;
      }
      if (modo !== 'hacia_destino' && rutaId == null) {
        return res.status(400).json({
          error: 'Invalid ids',
          details: 'For normal or reverse mode, idRuta is required.'
        });
      }

      if (modo === 'hacia_destino' && destinoPersonalizadoId != null) {
        const ya = await TrenesController.mensajeSiTrenYaEnEstacionDestino(trenId, destinoPersonalizadoId);
        if (ya) {
          return res.status(400).json({ error: ya });
        }
      }

      /** Skip useless dispatches: already at terminus requesting forward, or at start requesting return. */
      if (modo !== 'hacia_destino' && rutaId != null) {
        const pos = await prisma.posiciontren_actual.findUnique({
          where: { idTren: trenId },
          select: { estacionActualId: true }
        });
        const rutaInfo = await prisma.rutas.findUnique({
          where: { idRutas: rutaId },
          include: { rutaestacion: { orderBy: { Orden: 'asc' } } }
        });
        if (rutaInfo && rutaInfo.rutaestacion.length > 0 && pos?.estacionActualId != null) {
          const ord = rutaInfo.rutaestacion.map(re => re.idEstacion);
          const primera = ord[0]!;
          const ultima = ord[ord.length - 1]!;
          const aqui = pos.estacionActualId;
          if (modo === 'inverso' && aqui === ultima) {
            return res.status(400).json({
              error:
                'The train is already at the end of this route. Choose reverse direction to return toward the first station.'
            });
          }
          if (modo === 'normal' && aqui === primera) {
            return res.status(400).json({
              error:
                'The train is already at the first station of the route. Choose normal direction toward the terminus or another destination.'
            });
          }
        }
      }

      await prisma.$transaction(async tx => {
        await TrenesController.ejecutarDespachoEnTx(tx, {
          trenId,
          rutaId,
          modo,
          destinoPersonalizadoId
        });
      });

      simulacionService.eliminarTrenDeMemoria(trenId);

      try {
        if (typeof simulacionService.inicializarTrenes === 'function') {
          await simulacionService.inicializarTrenes();
          const dispatchSyncLabel =
            modo === 'hacia_destino'
              ? 'toward selected destination'
              : modo === 'inverso'
                ? 'toward line end (last station in order)'
                : 'return toward 1st station in order';
          console.log(`✅ Train ${trenId}: simulator synced (${dispatchSyncLabel}).`);
        }
      } catch (simError) {
        console.warn('⚠️ Warning while syncing memory:', simError);
      }

      return res.json({
        message: 'Train dispatched successfully',
        dispatch: {
          trainId: trenId,
          routeId: rutaId,
          mode: modo,
          customDestinationStationId: destinoPersonalizadoId
        }
      });
    } catch (error: any) {
      console.error('❌ Critical dispatch error:', error);
      return res.status(500).json({
        error: 'Could not dispatch train',
        details: error.message
      });
    }
  }

  /** Batch several trains toward the same destination station (default Montevideo). Route is optional (destination only). */
  static async despacharVariosHaciaDestino(req: Request, res: Response) {
    try {
      const body = req.body as {
        idTrenes?: number[];
        idRuta?: number;
        destinoEstacionId?: number | string | null;
        destinationStationId?: number | string | null;
      };

      const ids = Array.isArray(body.idTrenes) ? body.idTrenes.map(Number).filter(n => !isNaN(n)) : [];
      const rawRuta = body.idRuta;
      let rutaId: number | null = null;
      if (rawRuta !== undefined && rawRuta !== null && String(rawRuta).trim() !== '') {
        const n = Number(rawRuta);
        if (!Number.isFinite(n) || n < 1) {
          return res.status(400).json({ error: 'Invalid idRuta', details: 'Must be a route id >= 1.' });
        }
        rutaId = n;
      }

      if (ids.length === 0) {
        return res.status(400).json({ error: 'idTrenes is required (non-empty array)' });
      }

      const destinoRaw = readDestinationStationIdInput(body);
      let destinoPersonalizadoId: number | null =
        destinoRaw != null && String(destinoRaw).trim() !== '' ? Number(destinoRaw) : null;

      if (destinoPersonalizadoId != null) {
        const existe = await prisma.estaciones.findUnique({
          where: { idEstacion: destinoPersonalizadoId }
        });
        if (!existe) {
          return res.status(400).json({ error: 'destinationStationId does not exist' });
        }
      } else {
        const mv = await TrenesController.resolverEstacionNombreMontevideo();
        if (!mv) {
          return res.status(400).json({
            error: 'No Montevideo station; provide destinationStationId'
          });
        }
        destinoPersonalizadoId = mv.idEstacion;
      }

      const results: { trainId: number; ok: boolean; error?: string }[] = [];

      for (const trenId of ids) {
        const ya = await TrenesController.mensajeSiTrenYaEnEstacionDestino(trenId, destinoPersonalizadoId);
        if (ya) {
          results.push({ trainId: trenId, ok: false, error: ya });
          continue;
        }
        try {
          await prisma.$transaction(async tx => {
            await TrenesController.ejecutarDespachoEnTx(tx, {
              trenId,
              rutaId,
              modo: 'hacia_destino',
              destinoPersonalizadoId
            });
          });
          simulacionService.eliminarTrenDeMemoria(trenId);
          results.push({ trainId: trenId, ok: true });
        } catch (e: any) {
          results.push({ trainId: trenId, ok: false, error: e?.message || 'Error' });
        }
      }

      try {
        await simulacionService.inicializarTrenes();
      } catch (e) {
        console.warn('inicializarTrenes after batch dispatch:', e);
      }

      return res.json({
        message: 'Batch dispatch finished',
        destinationStationId: destinoPersonalizadoId,
        results
      });
    } catch (error: any) {
      console.error(error);
      return res.status(500).json({ error: 'Batch dispatch error', details: error.message });
    }
  }

  static async pausarSimulacion(req: Request, res: Response) {
    try {
      simulacionService.pausarSimulacion();
      return res.json({ message: 'Simulation paused globally' });
    } catch (error) {
      return res.status(500).json({ error: 'Could not pause simulation' });
    }
  }

  static async reanudarSimulacion(req: Request, res: Response) {
    try {
      simulacionService.reanudarSimulacion();
      return res.json({ message: 'Simulation resumed' });
    } catch (error) {
      return res.status(500).json({ error: 'Could not resume simulation' });
    }
  }

}