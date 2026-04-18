/** Disparado tras guardar estaciones/rutas para que el mapa vuelva a pedir `/api/mapa/config`. */
export const MAPA_REFETCH_EVENT = 'railroad:mapa-refetch';

export function requestMapaRefetch(): void {
  window.dispatchEvent(new Event(MAPA_REFETCH_EVENT));
}
