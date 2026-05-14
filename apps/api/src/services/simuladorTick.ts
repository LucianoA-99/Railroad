import { prisma } from '../lib/prisma';
import {
  arcoEstaBloqueadoActivo,
  encontrarCamino,
  invalidarCachesEstaciones
} from './pathfinding';
import { calcularDistancia } from '../../../../packages/database/cjs/geoUtils';


type ModoRecorrido = 'normal' | 'inverso' | 'directo';

/** `acercar`: reach the start of the line (first station in normal, last in reverse). `principal`: segment to the trip's final destination. */
type FaseRecorrido = 'acercar' | 'principal';

type EstadoInterno = {
  trenId: number;
  origen: number;
  /** Active `trenruta` → `rutas.idRutas`; fixes line order for the next segment. */
  idRuta: number | null;
  /** First and last station in published route order (`rutaestacion`). */
  primeraRuta: number;
  ultimaRuta: number;
  modo: ModoRecorrido;
  fase: FaseRecorrido;
  /** Trip logical destination (map / API): line end, return run, or chosen station. */
  destinoFinalViaje: number;
  siguiente?: number;
  progreso: number;
  distanciaTramo?: number;
  tiempoTotalTramoMs: number;
  tiempoRestanteMs: number;
  /** Current shortest path `origin → goal` (informational / trim on arrival). */
  planRuta?: number[];
  /**
   * After CASE A (moving block): do not pick the same `from→to` edge again on replan if the graph still offers it.
   */
  evitarArco?: { desde: number; hasta: number };
};

export class SimuladorTick {
  private estados = new Map<number, EstadoInterno>();
  private estacionesCache = new Map<number, { lat: number; lon: number }>();
  private sistemaPausado = false;
  private loopIniciado = false;

  /**
   * Starts the simulation interval if not already running.
   * Also reloads trains from the DB.
   */
  async iniciar() {
    if (this.loopIniciado) {
      await this.inicializarTrenes();
      return;
    }

    this.loopIniciado = true;
    console.log('🚀 Simulation system active (1s ticks)');
    await this.inicializarTrenes();

    setInterval(async () => {
      if (this.sistemaPausado) return;
      await this.tick(1000); // One tick ~= 1 second of simulation time
    }, 1000);
  }

  // Global simulation controls
    pausarSimulacion() {
      this.sistemaPausado = true;
    }

    reanudarSimulacion() {
      this.sistemaPausado = false;
    }
  async inicializar() {
    await this.recargarCacheEstaciones();
    await this.iniciar(); // Load trains into memory and start loop (see iniciar)
  }

  /** Reload station coordinates from the DB (after station CRUD). */
  async recargarCacheEstaciones() {
    const ests = await prisma.estaciones.findMany();
    this.estacionesCache.clear();
    ests.forEach(e => {
      this.estacionesCache.set(e.idEstacion, {
        lat: Number(e.lat),
        lon: Number(e.lon)
      });
    });
  }

  /**
   * If the train is already on the published `rutaestacion` order, always use `principal` phase:
   * goal comes from `metaActualCamino` (normal → last, reverse → first).
   * Use `acercar` only when the current position is off the line (join the line via the correct end).
   */
  private calcularFaseInicial(
    modo: ModoRecorrido,
    idsOrden: number[],
    origenActual: number
  ): FaseRecorrido {
    if (modo === 'directo') return 'principal';
    if (idsOrden.length === 0) return 'principal';
    const idxO = idsOrden.indexOf(origenActual);
    if (modo === 'normal' || modo === 'inverso') {
      return idxO === -1 ? 'acercar' : 'principal';
    }
    return 'principal';
  }

  async inicializarTrenes() {
    const ahora = new Date();
    const trenes = await prisma.trenes.findMany({
      where: { Estado: "RUNNING" },
      include: {
        trenruta: {
          where: {
            fechainicio: { lte: ahora },
            OR: [{ fechafin: null }, { fechafin: { gte: ahora } }]
          },
          /** Without orderBy, Prisma may return any active row → wrong assignment and train missing from sim. */
          orderBy: [{ fechainicio: 'desc' }, { idTrenRuta: 'desc' }],
          take: 1,
          include: {
            rutas: {
              include: { rutaestacion: { orderBy: { Orden: 'asc' } } }
            }
          }
        },
        posiciontren_actual: true
      }
    });

    for (const tren of trenes) {
      const ruta = tren.trenruta[0];
      if (!ruta) {
        this.estados.delete(tren.idTren);
        continue;
      }

      const orden = ruta.rutas?.rutaestacion;
      const tieneRecorrido = orden && orden.length > 0;
      const soloDestinoSinRuta =
        ruta.destinoPersonalizadoId != null && !tieneRecorrido;

      if (!tieneRecorrido && !soloDestinoSinRuta) {
        this.estados.delete(tren.idTren);
        continue;
      }

      let primeraId: number;
      let ultimaId: number;
      let idsOrdenEnRuta: number[] = [];
      if (soloDestinoSinRuta) {
        const d = ruta.destinoPersonalizadoId!;
        primeraId = d;
        ultimaId = d;
        idsOrdenEnRuta = [d];
      } else {
        const est = orden!;
        primeraId = est[0].idEstacion;
        ultimaId = est[est.length - 1].idEstacion;
        idsOrdenEnRuta = est.map(re => re.idEstacion);
      }

      const idRutaActual: number | null = ruta.idRuta ?? null;

      let destinoFinalViaje: number;
      let modo: ModoRecorrido;
      if (ruta.destinoPersonalizadoId != null) {
        destinoFinalViaje = ruta.destinoPersonalizadoId;
        modo = 'directo';
      } else if (ruta.sentidoInverso) {
        /**
         * UI "reverse direction" → in practice run toward line end
         * (ascending order: final goal = last station).
         */
        destinoFinalViaje = ultimaId;
        modo = 'normal';
      } else {
        /**
         * UI "normal (route direction)" → return run toward the first station in order.
         */
        destinoFinalViaje = primeraId;
        modo = 'inverso';
      }

      const origenActual = tren.posiciontren_actual?.estacionActualId || primeraId;

      const faseInicial = this.calcularFaseInicial(modo, idsOrdenEnRuta, origenActual);

      const estadoExistente = this.estados.get(tren.idTren);

      // If the train already exists in memory, refresh the trip when it changed and ALWAYS align
      // position/segment with the DB. Otherwise a second dispatch (same destination) leaves `siguiente=null`
      // in the DB while RAM kept the previous segment → e.g. Canelones toward Montevideo Central.
      if (estadoExistente) {
        if (
          estadoExistente.destinoFinalViaje !== destinoFinalViaje ||
          estadoExistente.modo !== modo ||
          estadoExistente.primeraRuta !== primeraId ||
          estadoExistente.ultimaRuta !== ultimaId ||
          estadoExistente.idRuta !== idRutaActual
        ) {
          console.log(`🔄 Updating train ${tren.idTren} trip → final destination ${destinoFinalViaje} (${modo})`);
          estadoExistente.destinoFinalViaje = destinoFinalViaje;
          estadoExistente.modo = modo;
          estadoExistente.primeraRuta = primeraId;
          estadoExistente.ultimaRuta = ultimaId;
          estadoExistente.planRuta = undefined;
          estadoExistente.evitarArco = undefined;
          estadoExistente.fase = faseInicial;
        }
        estadoExistente.idRuta = idRutaActual;

        const pos = tren.posiciontren_actual;
        const sigDb = pos?.siguienteEstacionId ?? undefined;
        const progDb = Number(pos?.progreso) || 0;
        estadoExistente.siguiente = sigDb;
        estadoExistente.progreso = progDb;
        estadoExistente.distanciaTramo = undefined;
        if (pos?.estacionActualId != null) {
          estadoExistente.origen = pos.estacionActualId;
        }

        let tiempoTotal = 0;
        let tiempoRestante = 0;
        if (sigDb != null && tren.VelocidadKmh > 0) {
          const coordsA = this.estacionesCache.get(estadoExistente.origen);
          const coordsB = this.estacionesCache.get(sigDb);
          if (coordsA && coordsB) {
            const distancia = calcularDistancia(coordsA.lat, coordsA.lon, coordsB.lat, coordsB.lon);
            tiempoTotal = (distancia / Number(tren.VelocidadKmh)) * 3600000;
            tiempoRestante = tiempoTotal * (1 - progDb);
          }
        }
        estadoExistente.tiempoTotalTramoMs = tiempoTotal;
        estadoExistente.tiempoRestanteMs = tiempoRestante;

        continue;
      }

      const siguienteId = tren.posiciontren_actual?.siguienteEstacionId;
      const progresoActual = Number(tren.posiciontren_actual?.progreso) || 0;

      let tiempoTotal = 0;
      let tiempoRestante = 0;

      // Recompute timings if already en route
      if (siguienteId && tren.VelocidadKmh > 0) {
        const coordsA = this.estacionesCache.get(origenActual);
        const coordsB = this.estacionesCache.get(siguienteId);

        if (coordsA && coordsB) {
          const distancia = calcularDistancia(coordsA.lat, coordsA.lon, coordsB.lat, coordsB.lon);
          tiempoTotal = (distancia / Number(tren.VelocidadKmh)) * 3600000;
          tiempoRestante = tiempoTotal * (1 - progresoActual);
        }
      }

      this.estados.set(tren.idTren, {
        trenId: tren.idTren,
        origen: origenActual,
        idRuta: idRutaActual,
        primeraRuta: primeraId,
        ultimaRuta: ultimaId,
        modo,
        fase: faseInicial,
        destinoFinalViaje,
        siguiente: siguienteId || undefined,
        progreso: progresoActual,
        tiempoRestanteMs: tiempoRestante,
        tiempoTotalTramoMs: tiempoTotal,
      });
    }
  }

  private sincronizarPlanConOrigen(plan: number[] | undefined, origen: number): number[] | undefined {
    if (!plan?.length) return undefined;
    const ix = plan.indexOf(origen);
    if (ix < 0) return undefined;
    return plan.slice(ix);
  }

  /** Next graph goal: approach correct line end, then trip final destination. */
  private metaActualCamino(estado: EstadoInterno): number {
    if (estado.modo === 'directo') {
      return estado.destinoFinalViaje;
    }
    if (estado.modo === 'normal') {
      return estado.fase === 'acercar' ? estado.primeraRuta : estado.ultimaRuta;
    }
    return estado.fase === 'acercar' ? estado.ultimaRuta : estado.primeraRuta;
  }

  async tick(deltaMs: number) {
    const batchAcciones: any[] = [];
    /** If the train is evicted from memory before STOP persists, GET /trenes shows RUNNING without sim (flaky). */
    const evictTrasPersistirStop = new Set<number>();

    for (const estado of this.estados.values()) {
      const tren = await prisma.trenes.findUnique({
        where: { idTren: estado.trenId },
        select: { idTren: true, Estado: true, VelocidadKmh: true }
      });

      if (!tren || tren.Estado !== "RUNNING") {
        this.estados.delete(estado.trenId);
        continue;
      }

      /** km/h from DB; 0 = stopped on track (do not use `|| 1`: 0 used to become 1 and edits looked like no-op). */
      const rawVel = Number(tren.VelocidadKmh);
      const velocidadKm = Number.isFinite(rawVel) ? Math.max(0, Math.trunc(rawVel)) : 0;
      if (velocidadKm === 0) {
        continue;
      }
      const velocidadActual = velocidadKm;
      const ahoraTick = new Date();

      // CASE A: train already moving between two stations
      if (estado.siguiente) {
        const obstruido = await arcoEstaBloqueadoActivo(estado.origen, estado.siguiente, ahoraTick);

        if (obstruido) {
          console.log(
            `⛔ Train ${estado.trenId}: blocked segment ${estado.origen}→${estado.siguiente}; return to station and replan`
          );
          estado.evitarArco = { desde: estado.origen, hasta: estado.siguiente };
          estado.planRuta = undefined;
          const coords = this.estacionesCache.get(estado.origen);
          estado.siguiente = undefined;
          estado.progreso = 0;
          estado.distanciaTramo = undefined;
          estado.tiempoTotalTramoMs = 0;
          estado.tiempoRestanteMs = 0;
          if (coords) {
            batchAcciones.push(
              prisma.posiciontren_actual.update({
                where: { idTren: estado.trenId },
                data: {
                  lat: String(coords.lat),
                  lon: String(coords.lon),
                  progreso: 0,
                  siguienteEstacionId: null,
                  estacionActualId: estado.origen
                }
              })
            );
          }
          continue;
        }

        /**
         * Each tick while moving: fresh graph + ensure current edge still exists and goal reachable.
         * If the segment no longer exists (event / data), replan at station; no path → stop.
         */
        const metaEnMovimiento = this.metaActualCamino(estado);
        invalidarCachesEstaciones();
        const { resultado: resMov, grafo: grafoMov } = await encontrarCamino(estado.origen, metaEnMovimiento, {
          forzarGrafoFresco: true
        });
        if (!resMov?.camino?.length || resMov.camino.length < 2) {
          console.warn(
            `[SIM] Train ${estado.trenId}: no path to goal ${metaEnMovimiento} from ${estado.origen}; stopping.`
          );
          batchAcciones.push(
            prisma.trenes.update({
              where: { idTren: estado.trenId },
              data: { Estado: 'STOPPED', VelocidadKmh: 0 }
            })
          );
          evictTrasPersistirStop.add(estado.trenId);
          continue;
        }
        const aristasO = grafoMov[estado.origen] ?? grafoMov[Number(estado.origen)] ?? [];
        const arcoActualSigueEnGrafo = aristasO.some(a => a.destino === estado.siguiente);
        if (!arcoActualSigueEnGrafo) {
          console.log(
            `🔄 Train ${estado.trenId}: edge ${estado.origen}→${estado.siguiente} no longer in graph; replan at station`
          );
          estado.evitarArco = undefined;
          estado.planRuta = undefined;
          const coords = this.estacionesCache.get(estado.origen);
          estado.siguiente = undefined;
          estado.progreso = 0;
          estado.distanciaTramo = undefined;
          estado.tiempoTotalTramoMs = 0;
          estado.tiempoRestanteMs = 0;
          if (coords) {
            batchAcciones.push(
              prisma.posiciontren_actual.update({
                where: { idTren: estado.trenId },
                data: {
                  lat: String(coords.lat),
                  lon: String(coords.lon),
                  progreso: 0,
                  siguienteEstacionId: null,
                  estacionActualId: estado.origen
                }
              })
            );
          }
          continue;
        }
      }

      // CASE B: train arrived at a station and looks for the next segment
      if (!estado.siguiente) {
        /**
         * Goal for current segment (`acercar` / `principal` phases). Dijkstra uses the full graph up to here;
         * the graph is rebuilt without edges blocked by active `bloqueaPaso` events.
         */
        const meta = this.metaActualCamino(estado);
        if (estado.evitarArco && estado.evitarArco.desde !== estado.origen) {
          estado.evitarArco = undefined;
        }
        invalidarCachesEstaciones();
        const evitarOpt =
          estado.evitarArco &&
          estado.evitarArco.desde === estado.origen &&
          estado.evitarArco.desde !== estado.evitarArco.hasta
            ? { desde: estado.evitarArco.desde, hasta: estado.evitarArco.hasta }
            : undefined;
        let { resultado, grafo } = await encontrarCamino(estado.origen, meta, {
          forzarGrafoFresco: true,
          evitarPrimeraArista: evitarOpt
        });

        /**
         * Always: shortest path on the **current graph** (blocking events excluded when building it).
         * No separate “published line” step: it competed with Dijkstra and caused A↔B loops.
         */
        let siguiente: number | null = null;
        if (!resultado?.camino?.length || resultado.camino.length < 2) {
          batchAcciones.push(prisma.trenes.update({
            where: { idTren: estado.trenId },
            data: { Estado: 'STOPPED', VelocidadKmh: 0 }
          }));
          evictTrasPersistirStop.add(estado.trenId);
          continue;
        }
        estado.planRuta = resultado.camino;
        siguiente = resultado.camino[1]!;

        if (await arcoEstaBloqueadoActivo(estado.origen, siguiente, ahoraTick)) {
          invalidarCachesEstaciones();
          estado.evitarArco = { desde: estado.origen, hasta: siguiente };
          const recal = await encontrarCamino(estado.origen, meta, {
            forzarGrafoFresco: true,
            evitarPrimeraArista: { desde: estado.origen, hasta: siguiente }
          });
          resultado = recal.resultado;
          grafo = recal.grafo;
          if (!resultado?.camino?.[1]) {
            siguiente = null;
          } else {
            siguiente = resultado.camino[1];
            estado.planRuta = resultado.camino;
          }
        }

        if (siguiente == null) {
          batchAcciones.push(
            prisma.trenes.update({
              where: { idTren: estado.trenId },
              data: { Estado: 'STOPPED', VelocidadKmh: 0 }
            })
          );
          evictTrasPersistirStop.add(estado.trenId);
          continue;
        }

        const aristasOrigen = grafo[estado.origen] ?? grafo[Number(estado.origen)] ?? [];
        const tramo = aristasOrigen.find(t => t.destino === siguiente);

        if (tramo) {
          if (
            estado.evitarArco &&
            estado.evitarArco.desde === estado.origen &&
            siguiente !== estado.evitarArco.hasta
          ) {
            estado.evitarArco = undefined;
          }
          estado.siguiente = siguiente;
          estado.distanciaTramo = Number(tramo.distancia);
          // Keep progress coming from the DB when present
          const progresoSeguro = Math.min(Math.max(estado.progreso, 0), 0.99);
          estado.tiempoTotalTramoMs = (estado.distanciaTramo / velocidadActual) * 3600000;
          // Remaining time from current progress
          estado.tiempoRestanteMs = estado.tiempoTotalTramoMs * (1 - progresoSeguro);
        } else {
          console.warn(
            `[SIM] Train ${estado.trenId}: edge ${estado.origen}→${siguiente} not found in graph; stopping.`
          );
          batchAcciones.push(
            prisma.trenes.update({
              where: { idTren: estado.trenId },
              data: { Estado: 'STOPPED', VelocidadKmh: 0 }
            })
          );
          evictTrasPersistirStop.add(estado.trenId);
          continue;
        }
      }

      /**
       * Effective speed from DB each tick: when it changes (e.g. edit to 3000 km/h),
       * recompute current segment duration keeping the same progress ratio.
       */
      if (
        estado.siguiente != null &&
        estado.distanciaTramo != null &&
        estado.distanciaTramo > 0
      ) {
        const totalMs = (estado.distanciaTramo / velocidadActual) * 3600000;
        estado.tiempoTotalTramoMs = Math.max(totalMs, 1);
        const p = Math.min(Math.max(estado.progreso, 0), 1);
        estado.tiempoRestanteMs = estado.tiempoTotalTramoMs * (1 - p);
      }

      // Update progress
      estado.tiempoRestanteMs -= deltaMs;
      const totalMs = estado.tiempoTotalTramoMs || 1;
      estado.progreso = Math.min(Math.max((totalMs - estado.tiempoRestanteMs) / totalMs, 0), 1);

      // Interpolate coordinates
      const coordsA = this.estacionesCache.get(estado.origen);
      const coordsB = this.estacionesCache.get(estado.siguiente!);

      if (coordsA && coordsB) {
        const latActual = coordsA.lat + (coordsB.lat - coordsA.lat) * estado.progreso;
        const lonActual = coordsA.lon + (coordsB.lon - coordsA.lon) * estado.progreso;

        // Verbose QA log
        console.log(`[SIM] Train ${tren.idTren} | progress: ${(estado.progreso * 100).toFixed(2)}% | lat: ${latActual.toFixed(4)}`);

        batchAcciones.push(
          prisma.posiciontren_actual.update({
            where: { idTren: estado.trenId },
            data: { 
              lat: latActual.toString(), 
              lon: lonActual.toString(), 
              progreso: estado.progreso, 
              estacionActualId: estado.origen,
              siguienteEstacionId: estado.siguiente 
            }
          })
        );
      }

      // Arrived at station: prepare next segment
      if (estado.tiempoRestanteMs <= 0) {
        console.log(`✨ Train ${estado.trenId} arrived at station ${estado.siguiente}`);
        estado.origen = estado.siguiente!;
        estado.siguiente = undefined;
        estado.progreso = 0;
        if (estado.modo === 'normal' && estado.fase === 'acercar' && estado.origen === estado.primeraRuta) {
          estado.fase = 'principal';
        } else if (estado.modo === 'inverso' && estado.fase === 'acercar' && estado.origen === estado.ultimaRuta) {
          estado.fase = 'principal';
        }
        estado.planRuta = this.sincronizarPlanConOrigen(estado.planRuta, estado.origen);
        if (estado.planRuta?.length === 1) {
          estado.planRuta = undefined;
        }

      }
    }

    if (batchAcciones.length > 0) {
      try {
        await prisma.$transaction(batchAcciones);
        for (const id of evictTrasPersistirStop) {
          this.estados.delete(id);
        }
      } catch (e) {
        console.error('[SIM] Tick persistence failed (keeping in-memory state for retry):', e);
      }
    }
  }

  public eliminarTrenDeMemoria(trenId: number) {
    this.estados.delete(trenId);
  }

  /**
   * After create/update/delete of an event that blocks segments: trains already on that edge
   * return to the segment origin station (same logic as CASE A), without waiting for the 1s tick.
   */
  async reaccionarABloqueosTrasCambioEventos() {
    const ahoraTick = new Date();
    const batchAcciones: any[] = [];
    for (const estado of this.estados.values()) {
      if (!estado.siguiente) continue;
      const obstruido = await arcoEstaBloqueadoActivo(estado.origen, estado.siguiente, ahoraTick);
      if (!obstruido) continue;
      console.log(
        `⛔ (post-event) Train ${estado.trenId}: blocked segment ${estado.origen}→${estado.siguiente}; return to station`
      );
      estado.evitarArco = { desde: estado.origen, hasta: estado.siguiente };
      estado.planRuta = undefined;
      const coords = this.estacionesCache.get(estado.origen);
      estado.siguiente = undefined;
      estado.progreso = 0;
      estado.distanciaTramo = undefined;
      estado.tiempoTotalTramoMs = 0;
      estado.tiempoRestanteMs = 0;
      if (coords) {
        batchAcciones.push(
          prisma.posiciontren_actual.update({
            where: { idTren: estado.trenId },
            data: {
              lat: String(coords.lat),
              lon: String(coords.lon),
              progreso: 0,
              siguienteEstacionId: null,
              estacionActualId: estado.origen
            }
          })
        );
      }
    }
    if (batchAcciones.length > 0) {
      await Promise.allSettled(batchAcciones);
    }
  }

  public getEstado() {
    return Array.from(this.estados.values()).map(e => ({
      trenId: e.trenId,
      origen: e.origen,
      /** Back-compat: trip logical destination (not the intermediate segment goal). */
      destino: e.destinoFinalViaje,
      siguiente: e.siguiente,
      progreso: e.progreso
    }));
  }
}