import { prisma } from '../lib/prisma';
import {
  invalidarCachesEstaciones,
  siguientePasoRecorridoLinea,
  arcoEstaBloqueadoActivo,
  encontrarCamino,
  caminoCompletoPorRecorridoPublicado
} from '../services/pathfinding';

jest.mock('../lib/prisma');

describe('pathfinding (servicio)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    invalidarCachesEstaciones();
  });

  describe('caminoCompletoPorRecorridoPublicado', () => {
    const ahora = new Date('2025-01-15T12:00:00.000Z');
    const grafo: Record<number, { destino: number; distancia: number }[]> = {
      1: [{ destino: 2, distancia: 1 }],
      2: [
        { destino: 1, distancia: 1 },
        { destino: 3, distancia: 1 }
      ],
      3: [{ destino: 2, distancia: 1 }]
    };

    it('debería retornar null si idRuta es null', async () => {
      await expect(caminoCompletoPorRecorridoPublicado(1, 2, null, ahora, grafo)).resolves.toBeNull();
    });

    it('debería retornar un solo nodo si origen es meta', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      await expect(caminoCompletoPorRecorridoPublicado(5, 5, 1, ahora, grafo)).resolves.toEqual([5]);
    });

    it('debería seguir el orden de ruta si hay aristas en el grafo', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        rutaestacion: [
          { idEstacion: 1, Orden: 1 },
          { idEstacion: 2, Orden: 2 },
          { idEstacion: 3, Orden: 3 }
        ]
      });
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);

      const camino = await caminoCompletoPorRecorridoPublicado(1, 3, 1, ahora, grafo);
      expect(camino).toEqual([1, 2, 3]);
    });

    it('debería retornar null si origen o meta no están en la ruta', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        rutaestacion: [{ idEstacion: 1, Orden: 1 }]
      });
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      await expect(caminoCompletoPorRecorridoPublicado(1, 9, 1, ahora, grafo)).resolves.toBeNull();
    });
  });

  describe('siguientePasoRecorridoLinea', () => {
    it('debería retornar null si origen y destino coinciden', async () => {
      await expect(siguientePasoRecorridoLinea(1, 1)).resolves.toBeNull();
    });

    it('debería usar orden de ruta cuando idRutaFiltro está definido', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 1,
        rutaestacion: [
          { idEstacion: 10, Orden: 1 },
          { idEstacion: 20, Orden: 2 },
          { idEstacion: 30, Orden: 3 }
        ]
      });

      await expect(siguientePasoRecorridoLinea(10, 30, 1)).resolves.toBe(20);
      await expect(siguientePasoRecorridoLinea(30, 10, 1)).resolves.toBe(20);
    });

    it('debería buscar en todas las rutas si no hay filtro', async () => {
      (prisma.rutas.findMany as jest.Mock).mockResolvedValue([
        {
          rutaestacion: [
            { idEstacion: 1, Orden: 1 },
            { idEstacion: 2, Orden: 2 }
          ]
        }
      ]);

      await expect(siguientePasoRecorridoLinea(1, 2)).resolves.toBe(2);
    });

    it('debería retornar null si la ruta filtrada no existe o está vacía', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(null);
      await expect(siguientePasoRecorridoLinea(1, 2, 99)).resolves.toBeNull();
    });

    it('debería retornar null si origen o destino no están en el orden', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        rutaestacion: [{ idEstacion: 1, Orden: 1 }]
      });
      await expect(siguientePasoRecorridoLinea(1, 9, 1)).resolves.toBeNull();
    });
  });

  describe('arcoEstaBloqueadoActivo', () => {
    it('debería retornar false sin tramos', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      await expect(arcoEstaBloqueadoActivo(1, 2)).resolves.toBe(false);
    });

    it('debería retornar true si hay bloqueo activo', async () => {
      const ahora = new Date();
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          eventotramo: [
            {
              bloqueaPaso: true,
              eventos: { fechainicio: ahora, fechafin: null }
            }
          ]
        }
      ]);

      await expect(arcoEstaBloqueadoActivo(1, 2, ahora)).resolves.toBe(true);
    });

    it('debería ignorar si bloqueaPaso es false', async () => {
      const ahora = new Date();
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          eventotramo: [
            {
              bloqueaPaso: false,
              eventos: { fechainicio: ahora, fechafin: null }
            }
          ]
        }
      ]);
      await expect(arcoEstaBloqueadoActivo(1, 2, ahora)).resolves.toBe(false);
    });

    it('debería ignorar evento ya finalizado', async () => {
      const pasado = new Date('2020-01-01T00:00:00.000Z');
      const ahora = new Date('2025-01-01T00:00:00.000Z');
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          eventotramo: [
            {
              bloqueaPaso: true,
              eventos: { fechainicio: pasado, fechafin: pasado }
            }
          ]
        }
      ]);
      await expect(arcoEstaBloqueadoActivo(1, 2, ahora)).resolves.toBe(false);
    });
  });

  describe('encontrarCamino', () => {
    it('debería encontrar camino simple en grafo sin bloqueos', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 10,
          eventotramo: []
        }
      ]);

      const { resultado } = await encontrarCamino(1, 2);
      expect(resultado?.camino).toEqual([1, 2]);
    });

    it('debería forzar grafo fresco con forzarGrafoFresco', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 1,
          eventotramo: []
        }
      ]);
      await encontrarCamino(1, 2, { forzarGrafoFresco: true });
      expect(prisma.tramoruta.findMany).toHaveBeenCalled();
    });

    it('debería retornar sin resultado si no hay aristas', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      const { resultado } = await encontrarCamino(1, 99);
      expect(resultado).toBeNull();
    });

    it('debería reusar el grafo cacheado dentro del TTL', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 1,
          eventotramo: []
        }
      ]);
      await encontrarCamino(1, 2);
      const llamadas = (prisma.tramoruta.findMany as jest.Mock).mock.calls.length;
      await encontrarCamino(1, 2);
      expect((prisma.tramoruta.findMany as jest.Mock).mock.calls.length).toBe(llamadas);
    });

    it('debería retornar null si evitarPrimeraArista elimina el único camino', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 1,
          eventotramo: []
        }
      ]);
      const { resultado } = await encontrarCamino(1, 2, {
        forzarGrafoFresco: true,
        evitarPrimeraArista: { desde: 1, hasta: 2 }
      });
      expect(resultado).toBeNull();
    });

    it('debería aplicar factorRetraso al peso del tramo', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 10,
          eventotramo: [
            {
              bloqueaPaso: false,
              eventos: {
                fechainicio: new Date('2000-01-01'),
                fechafin: null,
                factorRetraso: { toNumber: () => 2 }
              }
            }
          ]
        }
      ]);
      const { grafo } = await encontrarCamino(1, 2, { forzarGrafoFresco: true });
      const arista = grafo[1]?.find(e => e.destino === 2);
      expect(arista?.distancia).toBe(20);
    });

    it('debería excluir el par físico si cualquier tramoruta tiene bloqueo activo', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 1,
          eventotramo: [
            {
              bloqueaPaso: true,
              eventos: { fechainicio: new Date('2000-01-01'), fechafin: null }
            }
          ]
        },
        {
          idEstacionInicio: 2,
          idEstacionFin: 1,
          distancia_km: 1,
          eventotramo: []
        }
      ]);
      const { resultado } = await encontrarCamino(1, 2, { forzarGrafoFresco: true });
      expect(resultado).toBeNull();
    });

    it('debería hallar camino alternativo al evitar el primer arco', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 1,
          eventotramo: []
        },
        {
          idEstacionInicio: 2,
          idEstacionFin: 3,
          distancia_km: 1,
          eventotramo: []
        },
        {
          idEstacionInicio: 1,
          idEstacionFin: 3,
          distancia_km: 50,
          eventotramo: []
        }
      ]);
      const { resultado } = await encontrarCamino(1, 3, {
        forzarGrafoFresco: true,
        evitarPrimeraArista: { desde: 1, hasta: 2 }
      });
      expect(resultado?.camino).toEqual([1, 3]);
    });

    it('no aplica evitarPrimeraArista si el origen no coincide', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          distancia_km: 1,
          eventotramo: []
        }
      ]);
      const { resultado } = await encontrarCamino(1, 2, {
        forzarGrafoFresco: true,
        evitarPrimeraArista: { desde: 99, hasta: 2 }
      });
      expect(resultado?.camino).toEqual([1, 2]);
    });
  });

  describe('caminoCompletoPorRecorridoPublicado (bloqueos y bordes)', () => {
    const ahora = new Date('2025-06-01T12:00:00.000Z');
    const grafoOk: Record<number, { destino: number; distancia: number }[]> = {
      1: [{ destino: 2, distancia: 1 }, { destino: 3, distancia: 1 }],
      2: [{ destino: 1, distancia: 1 }, { destino: 3, distancia: 1 }],
      3: [{ destino: 2, distancia: 1 }, { destino: 1, distancia: 1 }]
    };

    it('debería retornar null si idRuta es NaN', async () => {
      await expect(caminoCompletoPorRecorridoPublicado(1, 2, Number.NaN, ahora, grafoOk)).resolves.toBeNull();
    });

    it('debería retornar null si un tramo consecutivo está bloqueado por evento', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        rutaestacion: [
          { idEstacion: 1, Orden: 1 },
          { idEstacion: 2, Orden: 2 },
          { idEstacion: 3, Orden: 3 }
        ]
      });
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValueOnce([
        {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          eventotramo: [
            {
              bloqueaPaso: true,
              eventos: { fechainicio: new Date('2000-01-01'), fechafin: null }
            }
          ]
        }
      ]);

      await expect(caminoCompletoPorRecorridoPublicado(1, 3, 1, ahora, grafoOk)).resolves.toBeNull();
    });

    it('debería retornar null si falta arista en el grafo entre estaciones consecutivas', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        rutaestacion: [
          { idEstacion: 1, Orden: 1 },
          { idEstacion: 2, Orden: 2 }
        ]
      });
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      const grafoSinArista: Record<number, { destino: number; distancia: number }[]> = {
        1: [],
        2: []
      };
      await expect(caminoCompletoPorRecorridoPublicado(1, 2, 1, ahora, grafoSinArista)).resolves.toBeNull();
    });
  });

  describe('siguientePasoRecorridoLinea (varias rutas)', () => {
    it('debería elegir la ruta correcta cuando findMany devuelve varias', async () => {
      (prisma.rutas.findMany as jest.Mock).mockResolvedValue([
        {
          rutaestacion: [
            { idEstacion: 1, Orden: 1 },
            { idEstacion: 2, Orden: 2 }
          ]
        },
        {
          rutaestacion: [
            { idEstacion: 10, Orden: 1 },
            { idEstacion: 20, Orden: 2 },
            { idEstacion: 30, Orden: 3 }
          ]
        }
      ]);

      await expect(siguientePasoRecorridoLinea(10, 30)).resolves.toBe(20);
    });
  });
});
