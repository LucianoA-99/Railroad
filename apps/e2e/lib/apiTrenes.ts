import type { APIRequestContext } from '@playwright/test';

/**
 * Base URL del servidor Express (rutas /trenes, /api/...).
 *
 * El front en desarrollo usa http://localhost:3000 fijo en los fetch, Playwright solo conoce
 * E2E_BASE_URL para el navegador, para que request.get/post desde tests apuntar al mismo backend,
 * definí E2E_API_URL cuando la API no esté en localhost:3000 (p. ej. CI con puerto distinto).
 */
export function apiBaseUrl(): string {
  return process.env.E2E_API_URL?.trim() || 'http://localhost:3000';
}

export const HEADERS_ADMIN = {
  'x-user-role': 'Admin',
  'Content-Type': 'application/json',
} as const;

export type TrenMapaApi = {
  idTren: number;
  Nombre: string;
  Estado: string;
  VelocidadKmh: number;
  posicion: {
    lat: number | null;
    lon: number | null;
    progreso: number;
  };
  /** Presente cuando el simulador tiene el tren en memoria (GET /trenes). */
  direccion?: {
    desdeEstacionId: number;
    haciaEstacionId: number | null;
    destinoFinalId: number | null;
  } | null;
};

export async function fetchTrenesMapa(req: APIRequestContext): Promise<{ trenes: TrenMapaApi[] }> {
  const res = await req.get(`${apiBaseUrl()}/trenes`, {
    headers: { 'x-user-role': 'Admin' },
  });
  if (!res.ok()) {
    throw new Error(`GET /trenes falló: ${res.status()}`);
  }
  return res.json() as Promise<{ trenes: TrenMapaApi[] }>;
}

export async function reanudarSimulacion(req: APIRequestContext): Promise<void> {
  const res = await req.post(`${apiBaseUrl()}/trenes/reanudar`, {
    headers: HEADERS_ADMIN,
  });
  if (!res.ok()) {
    throw new Error(`POST /trenes/reanudar: ${res.status()}`);
  }
}

/**
 * El simulador lee VelocidadKmh en cada tick con un valor muy alto el progreso en GET /trenes
 * cambia en segundos y el e2e deja de depender de corridas lentas.
 */
export const VELOCIDAD_KMH_MOVIMIENTO_RAPIDO_E2E = 100_000;

export async function aplicarVelocidadAltaAlTrenParaE2e(
  req: APIRequestContext,
  idTren: number,
  velocidadKmh: number = VELOCIDAD_KMH_MOVIMIENTO_RAPIDO_E2E,
): Promise<void> {
  const res = await req.patch(`${apiBaseUrl()}/trenes/${idTren}`, {
    headers: HEADERS_ADMIN,
    data: { VelocidadKmh: velocidadKmh },
  });
  if (!res.ok()) {
    const cuerpo = await res.text().catch(() => '');
    throw new Error(`PATCH /trenes/${idTren} (${res.status()}): ${cuerpo.slice(0, 400)}`);
  }
}

/**
 * Dos PATCH con valores distintos disparan inicializarTrenes dos veces en la API (RUNNING).
 * Útil cuando el sim quedó sin el tren en RAM pero la BD sigue en RUNNING (ej. Firefox lento / carrera).
 */
export async function bumpVelocidadParaResincronizarSimE2e(
  req: APIRequestContext,
  idTren: number,
): Promise<void> {
  const hi = VELOCIDAD_KMH_MOVIMIENTO_RAPIDO_E2E;
  await aplicarVelocidadAltaAlTrenParaE2e(req, idTren, Math.max(1, hi - 1));
  await aplicarVelocidadAltaAlTrenParaE2e(req, idTren, hi);
}

/** POST /api/trenes (ABM admin) respuesta incluye idTren */
export async function crearTrenPorApiAdmin(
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
    const cuerpo = await res.text().catch(() => '');
    throw new Error(`POST /api/trenes (${res.status()}): ${cuerpo.slice(0, 400)}`);
  }
  const body = (await res.json()) as { idTren?: unknown };
  const id = Number(body?.idTren);
  if (!Number.isFinite(id)) throw new Error('POST /api/trenes no devolvió idTren numérico.');
  return id;
}

export async function ponerTrenEnEstadoStopPorApi(
  req: APIRequestContext,
  idTren: number,
): Promise<void> {
  const res = await req.patch(`${apiBaseUrl()}/trenes/${idTren}/estado`, {
    headers: HEADERS_ADMIN,
    data: { estado: 'STOPPED' },
  });
  if (!res.ok()) {
    const cuerpo = await res.text().catch(() => '');
    throw new Error(`PATCH /trenes/${idTren}/estado (${res.status()}): ${cuerpo.slice(0, 200)}`);
  }
}

export async function borrarTrenAdminPorId(
  req: APIRequestContext,
  idTren: number,
): Promise<void> {
  const res = await req.delete(`${apiBaseUrl()}/api/trenes/${idTren}`, { headers: HEADERS_ADMIN });
  if (!res.ok()) {
    const cuerpo = await res.text().catch(() => '');
    throw new Error(`DELETE /api/trenes/${idTren} (${res.status()}): ${cuerpo.slice(0, 200)}`);
  }
}
