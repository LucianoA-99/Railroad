import { Request, Response } from 'express';
import type { Prisma } from '../../../../packages/database/generated/prisma';
import { prisma } from '../lib/prisma';
import { simulacionService } from '../services/simuladorTick.instance';
import { calcularDistancia } from '../../../../packages/database/cjs/geoUtils';

/** Si el tren está a menos de esto del punto destino (km), se considera “ya en destino” aunque `estacionActualId` esté mal cargado. */
const UMBRAL_KM_YA_EN_DESTINO = 0.75;

export class TrenesController {
  /** Al detener el tren, cierra la asignación de ruta abierta (fechafin null) para poder borrarlo después. */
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
   * Estación "Montevideo" por nombre: prioriza la que contiene "Central" (ej. Montevideo Central),
   * para no usar `findFirst` arbitrario sobre varias estaciones con "Montevideo" en el nombre.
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
   * Si el tren ya está parado en la estación destino (posición actual), devuelve mensaje para el cliente.
   * Coincide por id, por nombre normalizado, o por proximidad geográfica (corrige `estacionActualId` desincronizado).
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
      return `${tren.Nombre} (#${trenId}) ya se encuentra en ${estDest.NombreEstacion}.`;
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
        return `${tren.Nombre} (#${trenId}) ya se encuentra en ${estDest.NombreEstacion} (posición coincide con el destino).`;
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
      return `${tren.Nombre} (#${trenId}) ya se encuentra en ${estDest.NombreEstacion}.`;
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

  /** Listado plano para ABM (admin). */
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
      return res.status(500).json({ error: 'Error al obtener trenes' });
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
      if (!row) return res.status(404).json({ error: 'Tren no encontrado' });
      return res.json(TrenesController.serializeTrenAdmin(row));
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Error al obtener el tren' });
    }
  }

  static async getAll(req: Request, res: Response) {
    // Accesible por Admin y Observador (por defecto en las rutas)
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
      return res.status(500).json({ error: 'Error al obtener trenes' });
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
          /** Siempre el valor configurado en DB (antes se mostraba 0 si no estaba RUNNING y parecía que el PATCH no aplicaba). */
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
      return res.status(500).json({ error: 'Error al obtener estado con dirección' });
    }
  }


  static async create(req: Request, res: Response) {
    try {
      const { Nombre, VelocidadKmh, idEstacionInicial } = req.body;

      if (!Nombre) {
        return res.status(400).json({ error: 'El campo Nombre es obligatorio' });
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
              ? 'La estación inicial indicada no existe'
              : 'No se encontró la estación base de Montevideo en la DB'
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
      console.error('Error detallado al crear tren:', error);
      return res.status(500).json({
        error: 'Error interno',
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
        return res.status(404).json({ error: 'Tren no encontrado' });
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
          return res.status(400).json({ error: 'VelocidadKmh debe ser un número >= 0' });
        }
        data.VelocidadKmh = Math.trunc(v);
      }
      if (estadoVal !== undefined) {
        if (!['RUNNING', 'PAUSED', 'STOPPED'].includes(estadoVal)) {
          return res.status(400).json({ error: 'Estado inválido. Use RUNNING, PAUSED o STOPPED' });
        }
        data.Estado = estadoVal;
      }

      if (Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'No hay campos para actualizar' });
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
      return res.status(500).json({ error: 'Error al actualizar tren' });
    }
  }

  static async updateEstado(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { estado } = req.body;
      const trenId = Number(id);

      if (!estado) {
        return res.status(400).json({ error: 'El campo "estado" es obligatorio en el body' });
      }

      // Validar estados permitidos
      if (!['RUNNING', 'PAUSED', 'STOPPED'].includes(estado)) {
        return res.status(400).json({ error: 'Estado inválido. Use RUNNING, PAUSED o STOPPED' });
      }

      // VALIDACIÓN: Verificar si el tren existe antes de cambiar el estado
      const trenExistente = await prisma.trenes.findUnique({
        where: { idTren: trenId }
      });

      if (!trenExistente) {
        return res.status(404).json({ error: 'Tren no encontrado' });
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

      // Sincronizar con el motor de simulación
      if (estado === "RUNNING") {
        await simulacionService.inicializarTrenes();
      } else {
        // Si es PAUSED o STOPPED, lo quitamos de la memoria activa para ahorrar CPU
        // Al volver a RUNNING, el simulador lo recargará con su progreso actual
        simulacionService.eliminarTrenDeMemoria(trenId);
      }

      return res.json({ message: `Estado actualizado a ${estado}`, tren: trenActualizado });
    } catch (error) {
      return res.status(500).json({ error: 'Error al actualizar el estado del tren' });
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
      return res.status(404).json({ error: 'Tren no encontrado.' });
    }

    if (tren.Estado === "RUNNING" || tren.trenruta.length > 0) {
      return res.status(400).json({ 
        error: 'No se puede borrar: El tren tiene una ruta activa en este momento.',
        detalle: tren.Estado === "RUNNING" ? "Estado actual: En movimiento" : "Estado actual: Con ruta asignada"
      });
    }


    await prisma.$transaction([
      prisma.posiciontren_actual.deleteMany({ where: { idTren: trenId } }),
      prisma.trenruta.deleteMany({ where: { idTren: trenId } }),
      prisma.trenes.delete({ where: { idTren: trenId } })
    ]);

    simulacionService.eliminarTrenDeMemoria(trenId);

    return res.json({ message: `Tren ${trenId} eliminado de la flota.` });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al procesar la baja del tren.' });
  }
}

  /**
   * modo `normal`: destino = fin de línea; no teletransporta: mantiene estación/coords si ya hay posición (solo resetea tramo).
   * modo `inverso`: mismo criterio (el simulador lleva el tren por el grafo hasta el inicio del recorrido y luego hacia la 1.ª estación).
   * modo `hacia_destino`: destino = destinoPersonalizadoId (ej. Montevideo); `rutaId` puede ser null (solo destino, sin recorrido asignado).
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
      throw new Error('Este modo requiere idRuta');
    }
    if (modo === 'hacia_destino' && destinoPersonalizadoId == null) {
      throw new Error('hacia_destino requiere destinoPersonalizadoId');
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
        throw new Error('Ruta no encontrada o vacía');
      }

      const ord = rutaRows.rutaestacion;
      primera = ord[0];
      ultima = ord[ord.length - 1];
    } else {
      /**
       * Sin `idRuta` solo aplica `hacia_destino`. Antes se usaba una “fallback” que tomaba otra parada
       * de `rutaestacion` distinta al destino (p. ej. Canelones) y el tren spawneaba lejos de Montevideo.
       * Se ancla siempre en la estación destino del viaje.
       */
      const e = await tx.estaciones.findUnique({
        where: { idEstacion: destinoPersonalizadoId! },
        select: { idEstacion: true, lat: true, lon: true }
      });
      if (!e) throw new Error('Estación destino no existe');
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
        /** Si true: destino = estación "Montevideo" (por nombre) o la de destinoEstacionId */
        haciaMontevideo?: boolean;
        destinoEstacionId?: number | string | null;
      };

      const trenId = Number(body.idTren);
      if (isNaN(trenId)) {
        return res.status(400).json({ error: 'IDs inválidos', details: 'idTren debe ser un número.' });
      }

      /** `Boolean("false")` es true en JS; el front a veces manda string. */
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
      const quiereHacia = Boolean(body.haciaMontevideo) || body.destinoEstacionId != null;

      if (quiereInverso && quiereHacia) {
        return res.status(400).json({
          error: 'Usá solo una opción: sentido inverso o destino personalizado (Montevideo), no ambas'
        });
      }

      let modo: 'normal' | 'inverso' | 'hacia_destino' = 'normal';
      let destinoPersonalizadoId: number | null = null;

      if (quiereHacia) {
        modo = 'hacia_destino';
        if (body.destinoEstacionId != null && String(body.destinoEstacionId).trim() !== '') {
          destinoPersonalizadoId = Number(body.destinoEstacionId);
          const existe = await prisma.estaciones.findUnique({
            where: { idEstacion: destinoPersonalizadoId }
          });
          if (!existe) {
            return res.status(400).json({ error: 'destinoEstacionId no existe' });
          }
        } else {
          const mv = await TrenesController.resolverEstacionNombreMontevideo();
          if (!mv) {
            return res.status(400).json({
              error:
                'No hay estación con nombre que contenga "Montevideo". Creala o pasá destinoEstacionId.'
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
          return res.status(400).json({ error: 'idRuta inválido', details: 'Debe ser un id de ruta >= 1.' });
        }
        rutaId = n;
      }
      if (modo !== 'hacia_destino' && rutaId == null) {
        return res.status(400).json({
          error: 'IDs inválidos',
          details: 'Para modo normal o inverso, idRuta es obligatorio.'
        });
      }

      if (modo === 'hacia_destino' && destinoPersonalizadoId != null) {
        const ya = await TrenesController.mensajeSiTrenYaEnEstacionDestino(trenId, destinoPersonalizadoId);
        if (ya) {
          return res.status(400).json({ error: ya });
        }
      }

      /** Evita despachos inútiles: ya en fin de línea pidiendo ir al fin, o ya en inicio pidiendo vuelta. */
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
                'El tren ya está en el fin de línea de esta ruta. Elegí «Sentido inverso (vuelta…)» para volver hacia la primera estación.'
            });
          }
          if (modo === 'normal' && aqui === primera) {
            return res.status(400).json({
              error:
                'El tren ya está en la primera estación del recorrido. Elegí «Sentido normal (hacia fin de línea)» u otro destino.'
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
          const etiquetaDespacho =
            modo === 'hacia_destino'
              ? 'hacia destino elegido'
              : modo === 'inverso'
                ? 'hacia fin de línea (última estación del orden)'
                : 'vuelta hacia la 1.ª estación del orden';
          console.log(`✅ Tren ${trenId}: simulador sincronizado (${etiquetaDespacho}).`);
        }
      } catch (simError) {
        console.warn('⚠️ Advertencia al sincronizar memoria:', simError);
      }

      return res.json({
        message: 'Tren despachado correctamente',
        detalles: { trenId, rutaId, modo, destinoPersonalizadoId }
      });
    } catch (error: any) {
      console.error('❌ Error crítico en despacho:', error);
      return res.status(500).json({
        error: 'No se pudo despachar el tren',
        details: error.message
      });
    }
  }

  /** Varios trenes hacia la misma estación destino (por defecto Montevideo). La ruta es opcional (solo destino). */
  static async despacharVariosHaciaDestino(req: Request, res: Response) {
    try {
      const body = req.body as {
        idTrenes?: number[];
        idRuta?: number;
        destinoEstacionId?: number | string | null;
      };

      const ids = Array.isArray(body.idTrenes) ? body.idTrenes.map(Number).filter(n => !isNaN(n)) : [];
      const rawRuta = body.idRuta;
      let rutaId: number | null = null;
      if (rawRuta !== undefined && rawRuta !== null && String(rawRuta).trim() !== '') {
        const n = Number(rawRuta);
        if (!Number.isFinite(n) || n < 1) {
          return res.status(400).json({ error: 'idRuta inválido', details: 'Debe ser un id de ruta >= 1.' });
        }
        rutaId = n;
      }

      if (ids.length === 0) {
        return res.status(400).json({ error: 'Se requiere idTrenes (array no vacío)' });
      }

      let destinoPersonalizadoId: number | null =
        body.destinoEstacionId != null && String(body.destinoEstacionId).trim() !== ''
          ? Number(body.destinoEstacionId)
          : null;

      if (destinoPersonalizadoId != null) {
        const existe = await prisma.estaciones.findUnique({
          where: { idEstacion: destinoPersonalizadoId }
        });
        if (!existe) {
          return res.status(400).json({ error: 'destinoEstacionId no existe' });
        }
      } else {
        const mv = await TrenesController.resolverEstacionNombreMontevideo();
        if (!mv) {
          return res.status(400).json({
            error: 'No hay estación Montevideo; indicá destinoEstacionId'
          });
        }
        destinoPersonalizadoId = mv.idEstacion;
      }

      const resultados: { idTren: number; ok: boolean; error?: string }[] = [];

      for (const trenId of ids) {
        const ya = await TrenesController.mensajeSiTrenYaEnEstacionDestino(trenId, destinoPersonalizadoId);
        if (ya) {
          resultados.push({ idTren: trenId, ok: false, error: ya });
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
          resultados.push({ idTren: trenId, ok: true });
        } catch (e: any) {
          resultados.push({ idTren: trenId, ok: false, error: e?.message || 'Error' });
        }
      }

      try {
        await simulacionService.inicializarTrenes();
      } catch (e) {
        console.warn('inicializarTrenes tras batch:', e);
      }

      return res.json({
        message: 'Despacho por lotes finalizado',
        destinoEstacionId: destinoPersonalizadoId,
        resultados
      });
    } catch (error: any) {
      console.error(error);
      return res.status(500).json({ error: 'Error en despacho múltiple', details: error.message });
    }
  }

  static async pausarSimulacion(req: Request, res: Response) {
    try {
      simulacionService.pausarSimulacion();
      return res.json({ message: 'Simulación pausada globalmente' });
    } catch (error) {
      return res.status(500).json({ error: 'Error al pausar la simulación' });
    }
  }

  static async reanudarSimulacion(req: Request, res: Response) {
    try {
      simulacionService.reanudarSimulacion();
      return res.json({ message: 'Simulación reanudada' });
    } catch (error) {
      return res.status(500).json({ error: 'Error al reanudar la simulación' });
    }
  }

}