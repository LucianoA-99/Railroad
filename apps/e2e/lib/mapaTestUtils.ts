import { expect, type APIRequestContext, type Page } from '@playwright/test';

import { fetchTrenesMapa, type TrenMapaApi } from './apiTrenes';

/**
 * Navega a `/mapa` esperando dos GET 200 típicos de la página (config y listado público).
 * Humo por red sin depender del canvas de Leaflet.
 */
export async function irAMapaCuandoYaHayConfigYTrenes200(page: Page): Promise<void> {
  const esperarConfig = page.waitForResponse(
    (r) =>
      r.url().includes('/api/mapa/config') &&
      r.request().method() === 'GET' &&
      r.status() === 200,
    { timeout: 45_000 },
  );
  const esperarTrenesListaMapa = page.waitForResponse(
    (r) => {
      const url = r.url();
      const esListadoPublicoDeTrenes =
        /(^|\/)trenes\/?(\?|$)/.test(url) && !url.includes('/api/');
      return (
        esListadoPublicoDeTrenes && r.request().method() === 'GET' && r.status() === 200
      );
    },
    { timeout: 45_000 },
  );

  await page.goto('/mapa');
  const [resConfig, resTrenesMapa] = await Promise.all([esperarConfig, esperarTrenesListaMapa]);

  const cfg = (await resConfig.json()) as { estaciones?: unknown };
  expect(cfg.estaciones).toBeDefined();

  const trenesJson = (await resTrenesMapa.json()) as { trenes?: unknown };
  expect(Array.isArray(trenesJson.trenes)).toBeTruthy();
}

export async function comprobarQueElMapaSeMostróEnLaPantalla(page: Page): Promise<void> {
  await expect(page.getByTestId('mapa-loading')).toBeHidden({ timeout: 45_000 });
  await expect(page.getByTestId('mapa-root')).toBeVisible();
  await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 15_000 });
}

/**
 * Representación estable de lat/lon desde GET /trenes (la misma fuente que usa el mapa al pintar el tren).
 * Si cambia entre dos lecturas, hubo movimiento en la API (y el front lo reflejaría en el mapa).
 */
export function claveLatLonDelTrenParaCompararApi(t: TrenMapaApi | undefined): string {
  if (!t?.posicion) return '';
  const { lat, lon } = t.posicion;
  if (lat == null || lon == null) return '';
  const a = Number(lat);
  const b = Number(lon);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return '';
  return `${a.toFixed(6)};${b.toFixed(6)}`;
}

function segmentoClaveDireccion(t: TrenMapaApi | undefined): string {
  const d = t?.direccion;
  if (d == null) return '';
  return `${d.desdeEstacionId}>${d.haciaEstacionId ?? '?'}>${d.destinoFinalId ?? '?'}`;
}

/**
 * Una sola vista de lo que arma el marcador desde GET público /trenes: coords, progreso`y también
 * `direccion` del simulador
 */
export function claveRepresentacionEspacialParaMapaPorApi(t: TrenMapaApi | undefined): string {
  const ll = claveLatLonDelTrenParaCompararApi(t);
  const pRaw = t?.posicion?.progreso;
  const pNum = pRaw != null ? Number(pRaw) : Number.NaN;
  const prog = Number.isFinite(pNum) ? pNum.toFixed(4) : '';
  const dir = segmentoClaveDireccion(t);
  return `ll:${ll}|p:${prog}|d:${dir || '∅'}`;
}

export async function leerClaveEspacialViaApiParaMapa(
  request: APIRequestContext,
  idTren: number,
): Promise<string> {
  const { trenes } = await fetchTrenesMapa(request);
  return claveRepresentacionEspacialParaMapaPorApi(trenes.find((tr) => tr.idTren === idTren));
}

/** @deprecated Usar {@link leerClaveEspacialViaApiParaMapa}; se mantiene por compatibilidad. */
export async function leerParLatLonDelTrenEnApi(
  request: APIRequestContext,
  idTren: number,
): Promise<string> {
  return leerClaveEspacialViaApiParaMapa(request, idTren);
}

/**
 * Tras RUNNING, espera cambio respecto del snapshot en GET `/trenes` (lat/lon y/o `progreso`).
 * Equivalente estable a lo que puede reflejar el mapa
 */
export async function esperarDistintoParLatLonEnApi(opts: {
  request: APIRequestContext;
  idTren: number;
  referencia: string;
  timeoutMs?: number;
  intervals?: number[];
}): Promise<string> {
  const { request, idTren, referencia, timeoutMs = 65_000, intervals } = opts;

  const pasos =
    intervals ??
    [250, 400, 600, 900, 1200, 1800, 2500, 3500, 4500];

  await expect
    .poll(
      async () => leerClaveEspacialViaApiParaMapa(request, idTren),
      {
        timeout: timeoutMs,
        intervals: pasos,
        message: `Sin cambio en GET /trenes para el tren #${idTren} respecto de "${referencia}". Clave ll|p|dir (marcador igual que API).`,
      },
    )
    .not.toBe(referencia);

  return leerClaveEspacialViaApiParaMapa(request, idTren);
}

export function tiemposE2eDespachoMapaPorProyecto(projectName: string): {
  timeoutTestMs: number;
  timeoutPollMovimientoMs: number;
  timeoutEsperaSimEnGetTrenesMs: number;
} {
  if (projectName === 'firefox') {
    return {
      timeoutTestMs: 340_000,
      timeoutPollMovimientoMs: 185_000,
      timeoutEsperaSimEnGetTrenesMs: 95_000,
    };
  }
  return {
    timeoutTestMs: 165_000,
    timeoutPollMovimientoMs: 95_000,
    timeoutEsperaSimEnGetTrenesMs: 55_000,
  };
}

export async function esperarEstadoDelTrenEnApi(
  request: APIRequestContext,
  idTren: number,
  estadoEsperado: string,
): Promise<void> {
  await expect
    .poll(
      async () => {
        const { trenes } = await fetchTrenesMapa(request);
        return trenes.find((tr) => tr.idTren === idTren)?.Estado ?? '';
      },
      {
        timeout: 25_000,
        intervals: [300, 600, 1200],
      },
    )
    .toBe(estadoEsperado);
}

/**
 * Tras Estado: RUNNING, el listado público mezcla DB + memoria del sim; en clientes lentos puede demorar
 * en aparecer direccion o un progreso > 0. Sin esto la referencia queda estable y la siguiente espera hace timeout.
 *
 * Si el sim no encuentra camino, el tick puede pasar el tren a STOPPED y borrarlo de memoria, en ese caso
 * fallamos enseguida con un mensaje explícito
 */
export async function esperarQueGetTrenesReflejeSimulacionDelTren(
  request: APIRequestContext,
  idTren: number,
  opts?: { timeoutMs?: number; resyncSiSigueFallando?: () => Promise<void> },
): Promise<void> {
  const timeoutMs = opts?.timeoutMs ?? 35_000;
  const pollOpts = {
    timeout: timeoutMs,
    intervals: [200, 400, 700, 1200, 2000, 3500],
    message: `GET /trenes: el tren #${idTren} sigue RUNNING pero sin entrada de sim (direccion null y progreso 0) tras ${timeoutMs} ms.`,
  };

  const predicate = async (): Promise<boolean> => {
    const { trenes } = await fetchTrenesMapa(request);
    const t = trenes.find((tr) => tr.idTren === idTren);
    if (!t) return false;
    if (t.Estado !== 'RUNNING') {
      throw new Error(
        `Tras despacho el tren #${idTren} quedó en Estado=${t.Estado} (no RUNNING). Suele indicar que el sim detuvo el tren (p. ej. sin camino en el grafo hasta el destino) o que GET /trenes ya no lista el tren.`,
      );
    }
    if (t.direccion != null) return true;
    return Number(t.posicion?.progreso) > 0;
  };

  try {
    await expect.poll(predicate, pollOpts).toBe(true);
  } catch (e) {
    if (!opts?.resyncSiSigueFallando) throw e;
    await opts.resyncSiSigueFallando();
    await expect
      .poll(predicate, {
        ...pollOpts,
        message: `${pollOpts.message} (reintento tras resync en API).`,
      })
      .toBe(true);
  }
}

/** feedback del modal después de despachar */
export async function obtenerTextoDelFeedbackDelDespacho(page: Page): Promise<string> {
  const feedback = page.getByTestId('modal-despachar-feedback');
  await expect(feedback).toBeVisible({ timeout: 20_000 });
  return (await feedback.textContent()) ?? '';
}

export function textoSugiereDespachoCorrecto(texto: string): boolean {
  return /despachado|correctamente/i.test(texto);
}
