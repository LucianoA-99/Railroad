import type { APIRequestContext } from '@playwright/test';

import {
  apiBaseUrl,
  borrarTrenAdminPorId,
  crearTrenPorApiAdmin,
  ponerTrenEnEstadoStopPorApi,
} from './apiTrenes';

type EstacionMapa = {
  idEstacion: number;
  NombreEstacion: string;
  lat: number;
  lon: number;
};

const toRad = (g: number): number => (g * Math.PI) / 180;

function distanciaKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function coordenadasPlausiblesUruguay(lat: number, lon: number): boolean {
  return lat > -36 && lat < -29 && lon > -59 && lon < -52;
}

async function estacionesDelMapa(request: APIRequestContext): Promise<EstacionMapa[]> {
  const res = await request.get(`${apiBaseUrl()}/api/mapa/config`);
  if (!res.ok()) throw new Error(`GET /api/mapa/config falló: ${res.status()}`);
  const body = (await res.json()) as { estaciones?: EstacionMapa[] };
  if (!Array.isArray(body.estaciones) || body.estaciones.length === 0) {
    throw new Error('El mapa no tiene estaciones; no se puede fabricar el tren e2e.');
  }
  return body.estaciones;
}

/** Replica la misma idea que `TrenesController.resolverEstacionNombreMontevideo`. */
function estacionReferenciasMontevideo(estaciones: EstacionMapa[]): EstacionMapa | null {
  const cand = estaciones.filter((e) => e.NombreEstacion.toLowerCase().includes('montevideo'));
  if (cand.length === 0) return null;
  const central = cand.find((e) => e.NombreEstacion.toLowerCase().includes('central'));
  return (
    central ?? [...cand].sort((a, b) => a.NombreEstacion.localeCompare(b.NombreEstacion, 'es'))[0]
  );
}


function idEstacionInicialLejanaParaE2e(estaciones: EstacionMapa[], refMvd: EstacionMapa): number {
  const latRef = Number(refMvd.lat);
  const lonRef = Number(refMvd.lon);
  if (!coordenadasPlausiblesUruguay(latRef, lonRef)) {
    throw new Error(
      'La estación de referencia Montevideo no tiene coordenadas plausibles (aprox. Uruguay). Revisá el seed.',
    );
  }

  const otras = estaciones.filter(
    (e) =>
      e.idEstacion !== refMvd.idEstacion &&
      coordenadasPlausiblesUruguay(Number(e.lat), Number(e.lon)),
  );

  if (otras.length === 0) {
    throw new Error(
      'Necesitás al menos una estación más con coords plausibles (lat -36…-29, lon -59…-52) aparte de Montevideo.',
    );
  }

  let mejor = otras[0]!;
  let mejorKm = distanciaKm(Number(mejor.lat), Number(mejor.lon), latRef, lonRef);
  for (const e of otras.slice(1)) {
    const km = distanciaKm(Number(e.lat), Number(e.lon), latRef, lonRef);
    if (km > mejorKm) {
      mejorKm = km;
      mejor = e;
    }
  }

  return mejor.idEstacion;
}


export async function crearTrenFrescoParaTestDespachoMontevideo(opts: {
  request: APIRequestContext;
  etiquetaEjecución: string;
}): Promise<number> {
  const estaciones = await estacionesDelMapa(opts.request);
  const mv = estacionReferenciasMontevideo(estaciones);
  if (!mv) {
    throw new Error('No hay estación Montevideo en el dataset; este flujo UI usa “Montevideo (auto)”.');
  }
  const idInicial = idEstacionInicialLejanaParaE2e(estaciones, mv);

  const Nombre = `e2e-mapa-${opts.etiquetaEjecución}-${Date.now()}`.slice(0, 120);

  return crearTrenPorApiAdmin(opts.request, {
    Nombre,
    VelocidadKmh: 60,
    idEstacionInicial: idInicial,
  });
}

export async function intentarBorrarTrenE2e(request: APIRequestContext, idTren: number): Promise<void> {
  if (!Number.isFinite(idTren) || idTren <= 0) return;
  try {
    await ponerTrenEnEstadoStopPorApi(request, idTren);
  } catch {
    /* el delete puede fallar igual, seguimos */
  }
  try {
    await borrarTrenAdminPorId(request, idTren);
  } catch {
    /* limpieza */
  }
}
