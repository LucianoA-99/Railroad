import type { APIRequestContext } from '@playwright/test';

/**
 * Express server base URL (/trenes, /api/...).
 *
 * The dev front uses http://localhost:3000 in fetch; Playwright only knows E2E_BASE_URL for the browser.
 * Set E2E_API_URL when the API is not on localhost:3000 (e.g. CI on another port).
 */
export function apiBaseUrl(): string {
  return process.env.E2E_API_URL?.trim() || 'http://localhost:3000';
}

export const HEADERS_ADMIN = {
  'x-user-role': 'Admin',
  'Content-Type': 'application/json',
} as const;

/** Shape of one train in GET /trenes (map + public list). */
export type PublicTrainFromApi = {
  idTren: number;
  Nombre: string;
  Estado: string;
  VelocidadKmh: number;
  posicion: {
    lat: number | null;
    lon: number | null;
    progreso: number;
  };
  /** Present when the simulator holds the train in memory (GET /trenes). */
  direccion?: {
    desdeEstacionId: number;
    haciaEstacionId: number | null;
    destinoFinalId: number | null;
  } | null;
};

export async function fetchPublicTrainList(
  req: APIRequestContext,
): Promise<{ trenes: PublicTrainFromApi[] }> {
  const res = await req.get(`${apiBaseUrl()}/trenes`, {
    headers: { 'x-user-role': 'Admin' },
  });
  if (!res.ok()) {
    throw new Error(`GET /trenes failed: ${res.status()}`);
  }
  return res.json() as Promise<{ trenes: PublicTrainFromApi[] }>;
}

export async function resumeSimulation(req: APIRequestContext): Promise<void> {
  const res = await req.post(`${apiBaseUrl()}/trenes/reanudar`, {
    headers: HEADERS_ADMIN,
  });
  if (!res.ok()) {
    throw new Error(`POST /trenes/reanudar: ${res.status()}`);
  }
}

/**
 * The simulator reads VelocidadKmh each tick; with a very high value progress in GET /trenes
 * changes in seconds so e2e does not depend on slow runs.
 */
export const E2E_FAST_MOVEMENT_SPEED_KMH = 100_000;

export async function applyHighSpeedTrainForE2e(
  req: APIRequestContext,
  idTren: number,
  speedKmh: number = E2E_FAST_MOVEMENT_SPEED_KMH,
): Promise<void> {
  const res = await req.patch(`${apiBaseUrl()}/trenes/${idTren}`, {
    headers: HEADERS_ADMIN,
    data: { VelocidadKmh: speedKmh },
  });
  if (!res.ok()) {
    const body = await res.text().catch(() => '');
    throw new Error(`PATCH /trenes/${idTren} (${res.status()}): ${body.slice(0, 400)}`);
  }
}

/**
 * Two PATCHes with different values trigger initializeTrains twice on the API (RUNNING).
 * Useful when the sim lost the train in RAM but DB is still RUNNING (e.g. slow Firefox / race).
 */
export async function bumpSpeedToResyncSimE2e(req: APIRequestContext, idTren: number): Promise<void> {
  const hi = E2E_FAST_MOVEMENT_SPEED_KMH;
  await applyHighSpeedTrainForE2e(req, idTren, Math.max(1, hi - 1));
  await applyHighSpeedTrainForE2e(req, idTren, hi);
}

/** POST /api/trenes (admin ABM); response includes idTren */
export async function createTrainByAdminApi(
  req: APIRequestContext,
  payload: {
    Nombre: string;
    VelocidadKmh?: number;
    idEstacionInicial: number;
  },
): Promise<number> {
  const res = await req.post(`${apiBaseUrl()}/api/trenes`, {
    headers: HEADERS_ADMIN,
    data: {
      ...payload,
      VelocidadKmh: payload.VelocidadKmh ?? 0,
    },
  });
  if (!res.ok()) {
    const errBody = await res.text().catch(() => '');
    throw new Error(`POST /api/trenes (${res.status()}): ${errBody.slice(0, 400)}`);
  }
  const body = (await res.json()) as { idTren?: unknown };
  const id = Number(body?.idTren);
  if (!Number.isFinite(id)) throw new Error('POST /api/trenes did not return a numeric idTren.');
  return id;
}

export async function setTrainStateStoppedViaApi(
  req: APIRequestContext,
  idTren: number,
): Promise<void> {
  const res = await req.patch(`${apiBaseUrl()}/trenes/${idTren}/estado`, {
    headers: HEADERS_ADMIN,
    data: { estado: 'STOPPED' },
  });
  if (!res.ok()) {
    const body = await res.text().catch(() => '');
    throw new Error(`PATCH /trenes/${idTren}/estado (${res.status()}): ${body.slice(0, 200)}`);
  }
}

export async function deleteTrainByAdminId(req: APIRequestContext, idTren: number): Promise<void> {
  const res = await req.delete(`${apiBaseUrl()}/api/trenes/${idTren}`, { headers: HEADERS_ADMIN });
  if (!res.ok()) {
    const body = await res.text().catch(() => '');
    throw new Error(`DELETE /api/trenes/${idTren} (${res.status()}): ${body.slice(0, 200)}`);
  }
}
