import { prisma } from '../lib/prisma';
import {
  invalidarCachesEstaciones,
  siguientePasoRecorridoLinea,
  arcoEstaBloqueadoActivo,
  encontrarCamino,
  caminoCompletoPorRecorridoPublicado
} from '../services/pathfinding';

jest.mock('../lib/prisma');

describe('pathfinding (service)', () => {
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

    it('should return null when idRuta is null', async () => {
      await expect(caminoCompletoPorRecorridoPublicado(1, 2, null, ahora, grafo)).resolves.toBeNull();
    });

    it('should return a single node when origin is goal', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      await expect(caminoCompletoPorRecorridoPublicado(5, 5, 1, ahora, grafo)).resolves.toEqual([5]);
    });

    it('should follow route order when graph edges exist', async () => {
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

    it('should return null when origin or goal is not on the route', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        rutaestacion: [{ idEstacion: 1, Orden: 1 }]
      });
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      await expect(caminoCompletoPorRecorridoPublicado(1, 9, 1, ahora, grafo)).resolves.toBeNull();
    });
  });

  describe('siguientePasoRecorridoLinea', () => {
    it('should return null when origin and destination match', async () => {
      await expect(siguientePasoRecorridoLinea(1, 1)).resolves.toBeNull();
    });

    it('should use route order when idRutaFiltro is set', async () => {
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

    it('should search all routes when no filter', async () => {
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

    it('should return null when filtered route is missing or empty', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(null);
      await expect(siguientePasoRecorridoLinea(1, 2, 99)).resolves.toBeNull();
    });

    it('should return null when origin or destination not in order', async () => {
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        rutaestacion: [{ idEstacion: 1, Orden: 1 }]
      });
      await expect(siguientePasoRecorridoLinea(1, 9, 1)).resolves.toBeNull();
    });
  });

  describe('arcoEstaBloqueadoActivo', () => {
    it('should return false without segments', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      await expect(arcoEstaBloqueadoActivo(1, 2)).resolves.toBe(false);
    });

    it('should return true when active block exists', async () => {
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

    it('should ignore when bloqueaPaso is false', async () => {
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

    it('should ignore finished event', async () => {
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
    it('should find simple path in graph without blocks', async () => {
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

    it('should force fresh graph with forzarGrafoFresco', async () => {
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

    it('should return no result when there are no edges', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
      const { resultado } = await encontrarCamino(1, 99);
      expect(resultado).toBeNull();
    });

    it('should reuse cached graph within TTL', async () => {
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

    it('should return null when evitarPrimeraArista removes the only path', async () => {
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

    it('should apply delay factor to segment weight', async () => {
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

    it('should exclude physical pair when any tramoruta has active block', async () => {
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

    it('should find alternate path when skipping first edge', async () => {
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

    it('does not apply evitarPrimeraArista when origin does not match', async () => {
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

  describe('caminoCompletoPorRecorridoPublicado (blocks and edge cases)', () => {
    const ahora = new Date('2025-06-01T12:00:00.000Z');
    const grafoOk: Record<number, { destino: number; distancia: number }[]> = {
      1: [{ destino: 2, distancia: 1 }, { destino: 3, distancia: 1 }],
      2: [{ destino: 1, distancia: 1 }, { destino: 3, distancia: 1 }],
      3: [{ destino: 2, distancia: 1 }, { destino: 1, distancia: 1 }]
    };

    it('should return null when idRuta is NaN', async () => {
      await expect(caminoCompletoPorRecorridoPublicado(1, 2, Number.NaN, ahora, grafoOk)).resolves.toBeNull();
    });

    it('should return null when consecutive segment is blocked by event', async () => {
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

    it('should return null when graph edge between consecutive stations is missing', async () => {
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

  describe('siguientePasoRecorridoLinea (multiple routes)', () => {
    it('should pick correct route when findMany returns several', async () => {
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
