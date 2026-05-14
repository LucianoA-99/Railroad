import type { APIRequestContext } from '@playwright/test';

import {
  apiBaseUrl,
  createTrainByAdminApi,
  deleteTrainByAdminId,
  setTrainStateStoppedViaApi,
} from './apiTrains';

type MapStation = {
  idEstacion: number;
  NombreEstacion: string;
  lat: number;
  lon: number;
};

const toRad = (g: number): number => (g * Math.PI) / 180;

function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function plausibleUruguayCoords(lat: number, lon: number): boolean {
  return lat > -36 && lat < -29 && lon > -59 && lon < -52;
}

async function fetchMapStations(request: APIRequestContext): Promise<MapStation[]> {
  const res = await request.get(`${apiBaseUrl()}/api/mapa/config`);
  if (!res.ok()) throw new Error(`GET /api/mapa/config failed: ${res.status()}`);
  const body = (await res.json()) as { estaciones?: MapStation[] };
  if (!Array.isArray(body.estaciones) || body.estaciones.length === 0) {
    throw new Error('The map has no stations; cannot create e2e train.');
  }
  return body.estaciones;
}

/** Same idea as `TrenesController.resolverEstacionNombreMontevideo`. */
function pickMontevideoReferenceStation(stations: MapStation[]): MapStation | null {
  const cand = stations.filter((e) => e.NombreEstacion.toLowerCase().includes('montevideo'));
  if (cand.length === 0) return null;
  const central = cand.find((e) => e.NombreEstacion.toLowerCase().includes('central'));
  return (
    central ?? [...cand].sort((a, b) => a.NombreEstacion.localeCompare(b.NombreEstacion, 'es'))[0]
  );
}

function farthestInitialStationIdForE2e(stations: MapStation[], refMvd: MapStation): number {
  const latRef = Number(refMvd.lat);
  const lonRef = Number(refMvd.lon);
  if (!plausibleUruguayCoords(latRef, lonRef)) {
    throw new Error(
      'Montevideo reference station has implausible coordinates (approx. Uruguay). Check the seed.',
    );
  }

  const others = stations.filter(
    (e) =>
      e.idEstacion !== refMvd.idEstacion &&
      plausibleUruguayCoords(Number(e.lat), Number(e.lon)),
  );

  if (others.length === 0) {
    throw new Error(
      'Need at least one more station with plausible coords (lat -36…-29, lon -59…-52) besides Montevideo.',
    );
  }

  let best = others[0]!;
  let bestKm = haversineDistanceKm(Number(best.lat), Number(best.lon), latRef, lonRef);
  for (const e of others.slice(1)) {
    const km = haversineDistanceKm(Number(e.lat), Number(e.lon), latRef, lonRef);
    if (km > bestKm) {
      bestKm = km;
      best = e;
    }
  }

  return best.idEstacion;
}

export async function createFreshTrainForMontevideoDispatchE2e(opts: {
  request: APIRequestContext;
  runLabel: string;
}): Promise<number> {
  const stations = await fetchMapStations(opts.request);
  const mv = pickMontevideoReferenceStation(stations);
  if (!mv) {
    throw new Error('No Montevideo station in dataset; this UI flow uses “Montevideo (auto)”.');
  }
  const idInicial = farthestInitialStationIdForE2e(stations, mv);

  const Nombre = `e2e-mapa-${opts.runLabel}-${Date.now()}`.slice(0, 120);

  return createTrainByAdminApi(opts.request, {
    Nombre,
    VelocidadKmh: 60,
    idEstacionInicial: idInicial,
  });
}

export async function tryDeleteE2eTrain(request: APIRequestContext, idTren: number): Promise<void> {
  if (!Number.isFinite(idTren) || idTren <= 0) return;
  try {
    await setTrainStateStoppedViaApi(request, idTren);
  } catch {
    /* delete may still fail; continue */
  }
  try {
    await deleteTrainByAdminId(request, idTren);
  } catch {
    /* cleanup */
  }
}
