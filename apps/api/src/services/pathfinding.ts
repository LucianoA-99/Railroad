import path from 'path';
import * as dotenv from 'dotenv';
import { prisma } from '../lib/prisma';

dotenv.config({ path: path.resolve(__dirname, '../../../../packages/database/.env') });

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error("DATABASE_URL no encontrada");

type Grafo = Record<number, { destino: number; distancia: number }[]>;

let grafoCache: Grafo | null = null;
let cacheTimestamp = 0;
/** Simulación puede forzar reconstrucción; valor por defecto bajo para no ocultar bloqueos por eventos. */
const CACHE_TTL = 800;

const estacionesCache = new Map<number, any>();

/** Llamar tras crear/editar/borrar estaciones en DB para no usar coordenadas obsoletas. */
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

async function estaTramoOcupado(origen: number, destino: number) {
  const r = await prisma.tramo_reserva.findUnique({
    where: { origen_destino: { origen, destino } }
  });

  if (!r) return false;
  return new Date() < r.ocupadoHasta;
}

async function reservarTramo(origen: number, destino: number, duracionMs: number) {
  const ocupadoHasta = new Date(Date.now() + duracionMs);

  try {
    await prisma.tramo_reserva.upsert({
      where: { origen_destino: { origen, destino } },
      update: { ocupadoHasta },
      create: { origen, destino, ocupadoHasta }
    });

    return true;
  } catch {
    return false;
  }
}

/** Par de estaciones sin orientación (mismo tramo físico en ambos sentidos). */
function parCanonicoEstaciones(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

function eventoActivoEnFecha(e: { fechainicio: Date; fechafin: Date | null }, now: Date): boolean {
  return e.fechainicio <= now && (!e.fechafin || e.fechafin >= now);
}

/**
 * Indica si el arco origen↔destino tiene un evento activo con `bloqueaPaso` (cualquier `tramoruta` del par).
 * Consulta la DB directamente: no depende de la caché del grafo (evita que un tren entre a un tramo recién bloqueado).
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
 * Camino completo siguiendo solo el orden publicado de `rutaestacion` entre origen y meta (misma ruta).
 * null si no están en la misma línea, falta arista en el grafo o algún tramo consecutivo está bloqueado.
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
   * Si **cualquier** `tramoruta` entre el mismo par de estaciones tiene un evento activo con
   * `bloqueaPaso`, el tramo físico queda cerrado. Antes solo mirábamos fila a fila: otra ruta
   * duplicaba el arco sin evento y el tren seguía “como si nada”.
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

  while (a !== null) {
    camino.unshift(a);
    a = prev[a];
  }

  if (camino[0] !== origen) return null;

  return { camino };
}
/*
export async function simularViajeConRecalculo(
  trenId: number,
  origen: number,
  destino: number,
  velocidad: number
) {

  let actual = origen;

  while (actual !== destino) {

    const continuar = await esperarSiPausado(trenId);
    if (!continuar) return;

    const grafo = await obtenerGrafo();
    const res = dijkstra(grafo, actual, destino);

    if (!res) return;

    const siguiente = res.camino[1];
    if (!siguiente) return;

    if (await estaTramoOcupado(actual, siguiente)) {
      await delay(1000);
      continue;
    }

    const tramo = (grafo[actual] || []).find(v => v.destino === siguiente);
    if (!tramo) return;

    const tiempoMs = (tramo.distancia / velocidad) * 3600000;

    const ok = await reservarTramo(actual, siguiente, tiempoMs);
    if (!ok) continue;

    const estA = await getEstacion(actual);
    const estB = await getEstacion(siguiente);
    if (!estA || !estB) return;

    let elapsed = 0;
    const TICK = 1000;

    while (elapsed < tiempoMs) {

      const continuar = await esperarSiPausado(trenId);
      if (!continuar) return;

      const t = elapsed / tiempoMs;
      const pos = interpolar(estA, estB, t);

      await prisma.posiciontren_actual.upsert({
        where: { idTren: trenId },
        update: {
          lat: pos.lat,
          lon: pos.lon,
          progreso: t,
          estacionActualId: actual,
          siguienteEstacionId: siguiente
        },
        create: {
          idTren: trenId,
          lat: pos.lat,
          lon: pos.lon,
          progreso: t,
          estacionActualId: actual,
          siguienteEstacionId: siguiente
        }
      });

      await delay(TICK);
      elapsed += TICK;
    }

    actual = siguiente;
  }

  await prisma.trenes.update({
    where: { idTren: trenId },
    data: { Estado: "STOPPED" }
  });
}
*/
function clonarGrafo(grafo: Grafo): Grafo {
  const out: Grafo = {};
  for (const k of Object.keys(grafo)) {
    const id = Number(k);
    out[id] = (grafo[id] || []).map(e => ({ destino: e.destino, distancia: e.distancia }));
  }
  return out;
}

/** Quita solo la arista dirigida `desde → hasta` (copia del grafo). */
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
    /** Evita reelegir el mismo primer salto (p. ej. tramo bloqueado que aún figura en el grafo). */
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
    /** No hay ruta a la meta sin ese primer arco: no volver al grafo base (reelegiría el mismo salto). */
    resultado = null;
  } else if (sinCamino && grafoCalc !== grafoBase) {
    resultado = dijkstra(grafoBase, origenId, destinoId);
  }

  return { resultado, grafo: grafoBase };
}

/**
 * Si origen y destino figuran en el mismo orden de `rutaestacion`, devuelve la siguiente
 * parada hacia el destino por ese recorrido publicado. Así el tren no toma un atajo en el
 * grafo que salta estaciones intermedias de la línea.
 *
 * @param idRutaFiltro Si se indica (p. ej. la ruta del `trenruta` activo), solo se usa ese orden.
 *        Si no, se conserva el comportamiento anterior (primera ruta en la DB que contenga ambas paradas)
 *        y puede elegir mal con varias rutas que comparten estaciones.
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

/*
Dijkstra
Este algoritmo encuentra el camino de menor distancia entre dos estaciones dentro de una red
Funcionamiento:
1. Se inicializa la distancia a todas las estaciones como infinito, excepto el origen (0)
2. Se recorren las conexiones (tramos) disponibles.
3. En cada paso, se selecciona la estación no visitada con menor distancia acumulada
4. Se evaluan sus conexiones:
   - si pasar por esa estación reduce la distancia hacia otra, se actualiza
5. Se repite hasta llegar al destino o no haber más caminos posibles
6. Finalmente, se reconstruye el camino óptimo usando los nodos previos.

*/