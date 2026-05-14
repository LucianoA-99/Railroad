import path from 'path';
import * as dotenv from 'dotenv';
import { prisma } from '../lib/prisma';

dotenv.config({ path: path.resolve(__dirname, '../../../../packages/database/.env') });

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error('DATABASE_URL is not set');

type Grafo = Record<number, { destino: number; distancia: number }[]>;

let grafoCache: Grafo | null = null;
let cacheTimestamp = 0;
/** Simulation may force rebuild; short TTL so event blocks are not hidden for long. */
const CACHE_TTL = 800;

const estacionesCache = new Map<number, any>();

/** Call after create/update/delete stations in the DB so coordinates are not stale. */
export function invalidarCachesEstaciones() {
  estacionesCache.clear();
  grafoCache = null;
  cacheTimestamp = 0;
}

function delay(ms: number) {
  return new Promise(res => setTimeout(res, ms));
}

async function getEstadoTren(trenId: number) {
  const tren = await prisma.trenes.findUnique({
    where: { idTren: trenId },
    select: { Estado: true }
  });

  return tren?.Estado ?? "STOPPED";
}

async function esperarSiPausado(trenId: number) {
  while (true) {
    const estado = await getEstadoTren(trenId);

    if (estado === "RUNNING") return true;
    if (estado === "STOPPED") return false;

    // PAUSED
    await delay(1000);
  }
}

async function getEstacion(id: number) {
  if (estacionesCache.has(id)) return estacionesCache.get(id);

  const est = await prisma.estaciones.findUnique({
    where: { idEstacion: id }
  });

  estacionesCache.set(id, est);
  return est;
}

function interpolar(estA: any, estB: any, t: number) {
  return {
    lat: Number(estA.lat) + (Number(estB.lat) - Number(estA.lat)) * t,
    lon: Number(estA.lon) + (Number(estB.lon) - Number(estA.lon)) * t,
  };
}

/** Undirected station pair (same physical segment in both directions). */
function parCanonicoEstaciones(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

function eventoActivoEnFecha(e: { fechainicio: Date; fechafin: Date | null }, now: Date): boolean {
  return e.fechainicio <= now && (!e.fechafin || e.fechafin >= now);
}

/**
 * Whether the origin↔destination edge has an active event with `bloqueaPaso` (any `tramoruta` for that pair).
 * Queries the DB directly: does not rely on graph cache (avoids trains entering a segment just blocked).
 */
export async function arcoEstaBloqueadoActivo(
  idOrigen: number,
  idDestino: number,
  ahora: Date = new Date()
): Promise<boolean> {
  const tramos = await prisma.tramoruta.findMany({
    where: {
      OR: [
        { idEstacionInicio: idOrigen, idEstacionFin: idDestino },
        { idEstacionInicio: idDestino, idEstacionFin: idOrigen }
      ]
    },
    include: { eventotramo: { include: { eventos: true } } }
  });
  for (const tr of tramos) {
    for (const et of tr.eventotramo) {
      if (!et.bloqueaPaso) continue;
      if (!eventoActivoEnFecha(et.eventos, ahora)) continue;
      return true;
    }
  }
  return false;
}

function tieneAristaEnGrafo(grafo: Grafo, a: number, b: number): boolean {
  const lista = grafo[a] ?? grafo[Number(a)];
  if (!lista) return false;
  return lista.some(e => e.destino === b);
}

/**
 * Full path following only the published `rutaestacion` order between origin and goal (same route).
 * null if not on the same line, a graph edge is missing, or a consecutive segment is blocked.
 */
export async function caminoCompletoPorRecorridoPublicado(
  origenId: number,
  metaId: number,
  idRuta: number | null,
  ahora: Date,
  grafo: Grafo
): Promise<number[] | null> {
  if (origenId === metaId) return [origenId];
  if (idRuta == null || Number.isNaN(Number(idRuta))) return null;

  const r = await prisma.rutas.findUnique({
    where: { idRutas: idRuta },
    include: { rutaestacion: { orderBy: { Orden: 'asc' } } }
  });
  if (!r || r.rutaestacion.length === 0) return null;

  const ids = r.rutaestacion.map(re => re.idEstacion);
  const io = ids.indexOf(origenId);
  const im = ids.indexOf(metaId);
  if (io === -1 || im === -1) return null;

  const seg: number[] = [];
  if (io < im) {
    for (let i = io; i <= im; i++) seg.push(ids[i]!);
  } else if (io > im) {
    for (let i = io; i >= im; i--) seg.push(ids[i]!);
  } else {
    return [origenId];
  }

  for (let i = 0; i < seg.length - 1; i++) {
    const a = seg[i]!;
    const b = seg[i + 1]!;
    if (await arcoEstaBloqueadoActivo(a, b, ahora)) return null;
    if (!tieneAristaEnGrafo(grafo, a, b)) return null;
  }
  return seg;
}

async function construirGrafo(): Promise<Grafo> {
  const now = new Date();

  const tramos = await prisma.tramoruta.findMany({
    include: {
      eventotramo: {
        include: { eventos: true }
      }
    }
  });

  /**
   * If **any** `tramoruta` for the same station pair has an active event with `bloqueaPaso`,
   * the physical segment is closed. Previously we only checked row-by-row: another route
   * duplicated the edge without an event and the train kept going as if nothing happened.
   */
  const paresBloqueados = new Set<string>();
  for (const tramo of tramos) {
    for (const et of tramo.eventotramo) {
      const e = et.eventos;
      if (!eventoActivoEnFecha(e, now)) continue;
      if (et.bloqueaPaso) {
        paresBloqueados.add(parCanonicoEstaciones(tramo.idEstacionInicio, tramo.idEstacionFin));
        break;
      }
    }
  }

  const grafo: Grafo = {};

  for (const tramo of tramos) {
    const par = parCanonicoEstaciones(tramo.idEstacionInicio, tramo.idEstacionFin);
    if (paresBloqueados.has(par)) continue;

    let factor = 1;
    for (const et of tramo.eventotramo) {
      const e = et.eventos;
      if (!eventoActivoEnFecha(e, now)) continue;
      if (e.factorRetraso) {
        factor *= e.factorRetraso.toNumber();
      }
    }

    const dist = Number(tramo.distancia_km) * factor;

    if (!grafo[tramo.idEstacionInicio]) {
      grafo[tramo.idEstacionInicio] = [];
    }
    grafo[tramo.idEstacionInicio].push({
      destino: tramo.idEstacionFin,
      distancia: dist
    });

    if (!grafo[tramo.idEstacionFin]) {
      grafo[tramo.idEstacionFin] = [];
    }
    grafo[tramo.idEstacionFin].push({
      destino: tramo.idEstacionInicio,
      distancia: dist
    });
  }

  return grafo;
}

async function obtenerGrafo(): Promise<Grafo> {
  if (grafoCache && Date.now() - cacheTimestamp < CACHE_TTL) {
    return grafoCache;
  }

  grafoCache = await construirGrafo();
  cacheTimestamp = Date.now();

  return grafoCache;
}

function dijkstra(grafo: Grafo, origen: number, destino: number) {
  const dist: Record<number, number> = {};
  const prev: Record<number, number | null> = {};
  const visitados = new Set<number>();

  const nodos = new Set<number>();
  for (const o in grafo) {
    nodos.add(Number(o));
    for (const v of grafo[o]) nodos.add(v.destino);
  }

  for (const n of nodos) {
    dist[n] = Infinity;
    prev[n] = null;
  }

  dist[origen] = 0;

  while (true) {
    let actual: number | null = null;
    let menor = Infinity;

    for (const n of nodos) {
      if (!visitados.has(n) && dist[n] < menor) {
        menor = dist[n];
        actual = n;
      }
    }

    if (actual === null || actual === destino) break;

    visitados.add(actual);

    for (const v of grafo[actual] || []) {
      const nueva = dist[actual] + v.distancia;

      if (nueva < dist[v.destino]) {
        dist[v.destino] = nueva;
        prev[v.destino] = actual;
      }
    }
  }

  const camino: number[] = [];
  let a: number | null = destino;

  while (a != null) {
    camino.unshift(a);
    a = prev[a as number] ?? null;
  }

  if (camino.length === 0 || camino[0] !== origen) return null;

  return { camino };
}

function clonarGrafo(grafo: Grafo): Grafo {
  const out: Grafo = {};
  for (const k of Object.keys(grafo)) {
    const id = Number(k);
    out[id] = (grafo[id] || []).map(e => ({ destino: e.destino, distancia: e.distancia }));
  }
  return out;
}

/** Removes only the directed edge `from → to` (graph copy). */
function grafoSinArcoDirigido(grafo: Grafo, desde: number, hasta: number): Grafo {
  const g = clonarGrafo(grafo);
  const lista = g[desde] ?? g[Number(desde)];
  if (lista) {
    const filtrada = lista.filter(e => e.destino !== hasta);
    if (filtrada.length === 0) delete g[desde];
    else g[desde] = filtrada;
  }
  return g;
}

export async function encontrarCamino(
  origenId: number,
  destinoId: number,
  opciones?: {
    forzarGrafoFresco?: boolean;
      evitarPrimeraArista?: { desde: number; hasta: number };
  }
) {
  if (opciones?.forzarGrafoFresco) {
    grafoCache = null;
    cacheTimestamp = 0;
  }
  const grafoBase = await obtenerGrafo();
  let grafoCalc: Grafo = grafoBase;
  const ev = opciones?.evitarPrimeraArista;
  if (ev && ev.desde === origenId) {
    grafoCalc = grafoSinArcoDirigido(grafoBase, ev.desde, ev.hasta);
  }
  let resultado = dijkstra(grafoCalc, origenId, destinoId);
  const sinCamino = !resultado?.camino || resultado.camino.length < 2;
  if (sinCamino && grafoCalc !== grafoBase && opciones?.evitarPrimeraArista) {
    /** No path to goal without that first edge: do not fall back to base graph (would pick the same hop). */
    resultado = null;
  } else if (sinCamino && grafoCalc !== grafoBase) {
    resultado = dijkstra(grafoBase, origenId, destinoId);
  }

  return { resultado, grafo: grafoBase };
}

/**
 * When origin and destination appear in the same `rutaestacion` order, returns the next
 * stop toward the destination on that published line. This prevents the train from taking a graph
 * shortcut that skips intermediate stations on the line.
 *
 * @param idRutaFiltro When set (e.g. active `trenruta` route), only that order is used.
 *        Otherwise legacy behaviour: first route in the DB containing both stops, which can be wrong
 *        when several routes share stations.
 */
export async function siguientePasoRecorridoLinea(
  origenId: number,
  destinoId: number,
  idRutaFiltro?: number | null
): Promise<number | null> {
  if (origenId === destinoId) return null;

  const pasoEnOrden = (ids: number[], io: number, jd: number): number | null => {
    if (io < jd) return ids[io + 1]!;
    if (io > jd) return ids[io - 1]!;
    return null;
  };

  if (idRutaFiltro != null && !Number.isNaN(Number(idRutaFiltro))) {
    const r = await prisma.rutas.findUnique({
      where: { idRutas: idRutaFiltro },
      include: { rutaestacion: { orderBy: { Orden: 'asc' } } }
    });
    if (!r || r.rutaestacion.length === 0) return null;
    const ids = r.rutaestacion.map(re => re.idEstacion);
    const io = ids.indexOf(origenId);
    const jd = ids.indexOf(destinoId);
    if (io === -1 || jd === -1) return null;
    return pasoEnOrden(ids, io, jd);
  }

  const rutas = await prisma.rutas.findMany({
    include: {
      rutaestacion: { orderBy: { Orden: 'asc' } }
    }
  });

  for (const r of rutas) {
    const ids = r.rutaestacion.map(re => re.idEstacion);
    const io = ids.indexOf(origenId);
    const jd = ids.indexOf(destinoId);
    if (io === -1 || jd === -1) continue;
    if (io < jd) return ids[io + 1]!;
    if (io > jd) return ids[io - 1]!;
  }
  return null;
}
