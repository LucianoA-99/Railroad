import { expect, type APIRequestContext, type Page } from '@playwright/test';

import { fetchPublicTrainList, type PublicTrainFromApi } from './apiTrains';

/**
 * Go to `/mapa` and wait for the two usual GET 200 responses (map config + public train list).
 * Smoke for network without relying on the Leaflet canvas.
 */
export async function navigateToMapWhenConfigAndTrainsReturn200(page: Page): Promise<void> {
  const waitConfig = page.waitForResponse(
    (r) =>
      r.url().includes('/api/mapa/config') &&
      r.request().method() === 'GET' &&
      r.status() === 200,
    { timeout: 45_000 },
  );
  const waitPublicTrainList = page.waitForResponse(
    (r) => {
      const url = r.url();
      const isPublicTrainList = /(^|\/)trenes\/?(\?|$)/.test(url) && !url.includes('/api/');
      return isPublicTrainList && r.request().method() === 'GET' && r.status() === 200;
    },
    { timeout: 45_000 },
  );

  await page.goto('/mapa');
  const [resConfig, resTrainList] = await Promise.all([waitConfig, waitPublicTrainList]);

  const cfg = (await resConfig.json()) as { estaciones?: unknown };
  expect(cfg.estaciones).toBeDefined();

  const trainsJson = (await resTrainList.json()) as { trenes?: unknown };
  expect(Array.isArray(trainsJson.trenes)).toBeTruthy();
}

export async function expectMapVisibleWithLeaflet(page: Page): Promise<void> {
  await expect(page.getByTestId('mapa-loading')).toBeHidden({ timeout: 45_000 });
  await expect(page.getByTestId('mapa-root')).toBeVisible();
  await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 15_000 });
}

/**
 * Stable lat/lon string from GET /trenes (same source the map uses to draw the train).
 * If it changes between reads, the API moved (and the map would reflect it).
 */
export function trainLatLonKeyFromApi(t: PublicTrainFromApi | undefined): string {
  if (!t?.posicion) return '';
  const { lat, lon } = t.posicion;
  if (lat == null || lon == null) return '';
  const a = Number(lat);
  const b = Number(lon);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return '';
  return `${a.toFixed(6)};${b.toFixed(6)}`;
}

function directionSegmentKey(t: PublicTrainFromApi | undefined): string {
  const d = t?.direccion;
  if (d == null) return '';
  return `${d.desdeEstacionId}>${d.haciaEstacionId ?? '?'}>${d.destinoFinalId ?? '?'}`;
}

/**
 * Single snapshot of what the marker builds from public GET /trenes: coords, progress, and simulator `direccion`.
 */
export function trainSpatialSnapshotKeyFromApi(t: PublicTrainFromApi | undefined): string {
  const ll = trainLatLonKeyFromApi(t);
  const pRaw = t?.posicion?.progreso;
  const pNum = pRaw != null ? Number(pRaw) : Number.NaN;
  const prog = Number.isFinite(pNum) ? pNum.toFixed(4) : '';
  const dir = directionSegmentKey(t);
  return `ll:${ll}|p:${prog}|d:${dir || '∅'}`;
}

export async function readTrainSpatialSnapshotKeyFromApi(
  request: APIRequestContext,
  idTren: number,
): Promise<string> {
  const { trenes } = await fetchPublicTrainList(request);
  return trainSpatialSnapshotKeyFromApi(trenes.find((tr) => tr.idTren === idTren));
}

/** @deprecated Use {@link readTrainSpatialSnapshotKeyFromApi}. */
export async function readTrainLatLonKeyFromApi(
  request: APIRequestContext,
  idTren: number,
): Promise<string> {
  return readTrainSpatialSnapshotKeyFromApi(request, idTren);
}

/**
 * After RUNNING, wait until GET `/trenes` snapshot (lat/lon and/or `progreso`) differs from `baselineSnapshot`.
 */
export async function waitForTrainSpatialSnapshotToChange(opts: {
  request: APIRequestContext;
  idTren: number;
  baselineSnapshot: string;
  timeoutMs?: number;
  intervals?: number[];
}): Promise<string> {
  const { request, idTren, baselineSnapshot, timeoutMs = 65_000, intervals } = opts;

  const steps = intervals ?? [250, 400, 600, 900, 1200, 1800, 2500, 3500, 4500];

  await expect
    .poll(async () => readTrainSpatialSnapshotKeyFromApi(request, idTren), {
      timeout: timeoutMs,
      intervals: steps,
      message: `No change in GET /trenes for train #${idTren} vs "${baselineSnapshot}". Key ll|p|dir (marker matches API).`,
    })
    .not.toBe(baselineSnapshot);

  return readTrainSpatialSnapshotKeyFromApi(request, idTren);
}

export function mapDispatchE2eTimeouts(projectName: string): {
  timeoutTestMs: number;
  timeoutPollMovementMs: number;
  timeoutWaitSimulatorOnGetTrainsMs: number;
} {
  if (projectName === 'firefox') {
    return {
      timeoutTestMs: 340_000,
      timeoutPollMovementMs: 185_000,
      timeoutWaitSimulatorOnGetTrainsMs: 95_000,
    };
  }
  return {
    timeoutTestMs: 165_000,
    timeoutPollMovementMs: 95_000,
    timeoutWaitSimulatorOnGetTrainsMs: 55_000,
  };
}

export async function waitForTrainStateViaPublicApi(
  request: APIRequestContext,
  idTren: number,
  expectedState: string,
): Promise<void> {
  await expect
    .poll(
      async () => {
        const { trenes } = await fetchPublicTrainList(request);
        return trenes.find((tr) => tr.idTren === idTren)?.Estado ?? '';
      },
      {
        timeout: 25_000,
        intervals: [300, 600, 1200],
      },
    )
    .toBe(expectedState);
}

/**
 * After RUNNING, the public list mixes DB + simulator memory; on slow clients `direccion` or progress > 0 can lag.
 * If the sim finds no path, a tick may set STOPPED and drop memory — fail fast with a clear error.
 */
export async function waitForSimulatorVisibleOnPublicTrainList(
  request: APIRequestContext,
  idTren: number,
  opts?: { timeoutMs?: number; resyncIfStillFailing?: () => Promise<void> },
): Promise<void> {
  const timeoutMs = opts?.timeoutMs ?? 35_000;
  const pollOpts = {
    timeout: timeoutMs,
    intervals: [200, 400, 700, 1200, 2000, 3500],
    message: `GET /trenes: train #${idTren} stays RUNNING but still no sim entry (direccion null and progress 0) after ${timeoutMs} ms.`,
  };

  const predicate = async (): Promise<boolean> => {
    const { trenes } = await fetchPublicTrainList(request);
    const t = trenes.find((tr) => tr.idTren === idTren);
    if (!t) return false;
    if (t.Estado !== 'RUNNING') {
      throw new Error(
        `After dispatch train #${idTren} has Estado=${t.Estado} (not RUNNING). Often means the sim stopped the train (e.g. no path in the graph to the destination) or GET /trenes no longer lists it.`,
      );
    }
    if (t.direccion != null) return true;
    return Number(t.posicion?.progreso) > 0;
  };

  try {
    await expect.poll(predicate, pollOpts).toBe(true);
  } catch (e) {
    if (!opts?.resyncIfStillFailing) throw e;
    await opts.resyncIfStillFailing();
    await expect
      .poll(predicate, {
        ...pollOpts,
        message: `${pollOpts.message} (retry after API resync).`,
      })
      .toBe(true);
  }
}

/** Text shown in the dispatch modal after submit */
export async function getDispatchModalFeedbackText(page: Page): Promise<string> {
  const feedback = page.getByTestId('modal-despachar-feedback');
  await expect(feedback).toBeVisible({ timeout: 20_000 });
  return (await feedback.textContent()) ?? '';
}

export function dispatchFeedbackLooksSuccessful(text: string): boolean {
  return /dispatched|successfully|done|train dispatched/i.test(text);
}
