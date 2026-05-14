import { prisma } from '../lib/prisma';
import { arcoEstaBloqueadoActivo, encontrarCamino } from '../services/pathfinding';
import { SimuladorTick } from '../services/simuladorTick';

jest.mock('../lib/prisma');
jest.mock('../services/pathfinding', () => {
  const actual = jest.requireActual<typeof import('../services/pathfinding')>('../services/pathfinding');
  return {
    ...actual,
    arcoEstaBloqueadoActivo: jest.fn().mockResolvedValue(false),
    encontrarCamino: jest.fn()
  };
});

const grafoBasico10a20 = {
  10: [{ destino: 20, distancia: 50 }],
  20: [{ destino: 10, distancia: 50 }]
};

describe('SimuladorTick', () => {
  let sim: SimuladorTick;

  beforeEach(() => {
    jest.clearAllMocks();
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (encontrarCamino as jest.Mock).mockResolvedValue({
      resultado: { camino: [10, 20] },
      grafo: grafoBasico10a20
    });
    sim = new SimuladorTick();
  });

  it('recargarCacheEstaciones fills station coordinates', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 1, lat: '-34.5', lon: '-56.2' }
    ]);
    await sim.recargarCacheEstaciones();
    expect(prisma.estaciones.findMany).toHaveBeenCalledWith();
  });

  it('eliminarTrenDeMemoria removes train from memory', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([]);
    await sim.inicializarTrenes();
    sim.eliminarTrenDeMemoria(999);
    expect(sim.getEstado()).toEqual([]);
  });

  it('getEstado reflects RUNNING trains with active route', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 1,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);

    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    expect(prisma.trenes.findMany).toHaveBeenCalledWith({
      where: { Estado: 'RUNNING' },
      include: {
        trenruta: {
          where: {
            fechainicio: { lte: expect.any(Date) },
            OR: [{ fechafin: null }, { fechafin: { gte: expect.any(Date) } }]
          },
          orderBy: [{ fechainicio: 'desc' }, { idTrenRuta: 'desc' }],
          take: 1,
          include: {
            rutas: {
              include: { rutaestacion: { orderBy: { Orden: 'asc' } } }
            }
          }
        },
        posiciontren_actual: true
      }
    });

    const estado = sim.getEstado();
    expect(estado.length).toBe(1);
    expect(estado[0]).toMatchObject({
      trenId: 1,
      origen: 10,
      destino: 10,
      siguiente: 20
    });
  });

  it('pausarSimulacion and reanudarSimulacion do not throw', () => {
    sim.pausarSimulacion();
    sim.reanudarSimulacion();
  });

  it('tick with empty simulator state does not query trains', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([]);
    await sim.tick(100);
    expect(prisma.trenes.findUnique).not.toHaveBeenCalled();
  });

  it('reaccionarABloqueosTrasCambioEventos updates position when segment is blocked', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 7,
        VelocidadKmh: 60,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.2
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(true);
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.reaccionarABloqueosTrasCambioEventos();

    expect(arcoEstaBloqueadoActivo).toHaveBeenCalled();
    expect(prisma.posiciontren_actual.update).toHaveBeenCalled();
  });

  it('tick removes train when DB shows STOPPED', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 3,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.1
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();
    expect(sim.getEstado()).toHaveLength(1);

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 3,
      Estado: 'STOPPED',
      VelocidadKmh: 0
    });

    await sim.tick(100);
    expect(sim.getEstado()).toEqual([]);
  });

  it('tick does not advance when VelocidadKmh is 0', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 4,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.5
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 4,
      Estado: 'RUNNING',
      VelocidadKmh: 0
    });

    await sim.tick(500);
    expect(prisma.posiciontren_actual.update).not.toHaveBeenCalled();
  });

  it('tick case A: blocked segment sends train back to station', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 5,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.3
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 5,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(true);
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(100);

    expect(prisma.posiciontren_actual.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { idTren: 5 },
        data: expect.objectContaining({
          siguienteEstacionId: null,
          estacionActualId: 10
        })
      })
    );
  });

  it('tick while moving updates position when segment is not blocked', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 6,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.1
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 6,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(100);

    expect(prisma.posiciontren_actual.update).toHaveBeenCalled();
  });

  it('inicializar reloads stations and starts the interval loop', async () => {
    const spy = jest.spyOn(global, 'setInterval').mockReturnValue(123 as unknown as NodeJS.Timeout);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([]);

    await sim.inicializar();

    expect(prisma.estaciones.findMany).toHaveBeenCalled();
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('iniciar with loop already running only refreshes trains', async () => {
    const spy = jest.spyOn(global, 'setInterval').mockReturnValue(456 as unknown as NodeJS.Timeout);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([]);

    await sim.inicializar();
    const intervalCalls = spy.mock.calls.length;
    (prisma.trenes.findMany as jest.Mock).mockClear();
    await sim.inicializar();

    expect(spy.mock.calls.length).toBe(intervalCalls);
    expect(prisma.trenes.findMany).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('inicializarTrenes with only custom destination and empty rutaestacion', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 8,
        VelocidadKmh: 40,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: null,
            destinoPersonalizadoId: 99,
            sentidoInverso: false,
            rutas: { rutaestacion: [] }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 99,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 99, lat: '-35', lon: '-57' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    expect(sim.getEstado()[0]).toMatchObject({
      trenId: 8,
      destino: 99,
      siguiente: undefined
    });
  });

  it('inicializarTrenes skips train without route or custom destination', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 11,
        VelocidadKmh: 40,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: { rutaestacion: [] }
          }
        ],
        posiciontren_actual: null
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();
    expect(sim.getEstado()).toEqual([]);
  });

  it('inicializarTrenes updates in-memory state when the trip changes', async () => {
    const trenBase = {
      idTren: 12,
      VelocidadKmh: 60,
      Estado: 'RUNNING',
      trenruta: [
        {
          idRuta: 1,
          destinoPersonalizadoId: null,
          sentidoInverso: false,
          rutas: {
            rutaestacion: [
              { idEstacion: 10, Orden: 1 },
              { idEstacion: 20, Orden: 2 }
            ]
          }
        }
      ],
      posiciontren_actual: {
        estacionActualId: 10,
        siguienteEstacionId: 20,
        progreso: 0.2
      }
    };
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);

    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([trenBase]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        ...trenBase,
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: 20,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ]
      }
    ]);
    await sim.inicializarTrenes();

    expect(sim.getEstado()[0]?.destino).toBe(20);
  });

  it('setInterval callback does not call tick while simulation is paused', async () => {
    let intervalCb: (() => void | Promise<void>) | undefined;
    const spy = jest.spyOn(global, 'setInterval').mockImplementation(((fn: (..._a: unknown[]) => void) => {
      intervalCb = fn as () => void | Promise<void>;
      return 999 as unknown as NodeJS.Timeout;
    }) as typeof setInterval);

    const tickSpy = jest.spyOn(SimuladorTick.prototype, 'tick').mockResolvedValue(undefined as never);

    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([]);

    await sim.inicializar();
    sim.pausarSimulacion();
    expect(intervalCb).toBeDefined();
    await (intervalCb as () => Promise<void>)();

    expect(tickSpy).not.toHaveBeenCalled();

    tickSpy.mockRestore();
    spy.mockRestore();
  });

  it('inicializarTrenes clears state when there is no active trenruta', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 50,
        VelocidadKmh: 40,
        Estado: 'RUNNING',
        trenruta: [],
        posiciontren_actual: null
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();
    expect(sim.getEstado()).toEqual([]);
  });

  it('case A blocked without coords in cache does not enqueue position update', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    await sim.recargarCacheEstaciones();

    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 51,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.2
        }
      }
    ]);
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 51,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(true);
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(50);

    expect(prisma.posiciontren_actual.update).not.toHaveBeenCalled();
  });

  it('while moving: no path to goal stops the train', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 52,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.1
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 52,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (encontrarCamino as jest.Mock).mockResolvedValue({
      resultado: { camino: [10] },
      grafo: grafoBasico10a20
    });
    (prisma.trenes.update as jest.Mock).mockResolvedValue({});

    await sim.tick(100);

    expect(prisma.trenes.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { idTren: 52 },
        data: { Estado: 'STOPPED', VelocidadKmh: 0 }
      })
    );
    expect(sim.getEstado()).toEqual([]);
  });

  it('while moving: current edge missing from graph replans at station', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 53,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.1
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 53,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (encontrarCamino as jest.Mock).mockResolvedValue({
      resultado: { camino: [10, 20] },
      grafo: { 10: [{ destino: 99, distancia: 1 }] }
    });
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(100);

    expect(prisma.posiciontren_actual.update).toHaveBeenCalled();
    expect(sim.getEstado()[0]?.siguiente).toBeUndefined();
  });

  it('at station: no path stops the train', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 54,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 54,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (encontrarCamino as jest.Mock).mockResolvedValue({
      resultado: null,
      grafo: {}
    });
    (prisma.trenes.update as jest.Mock).mockResolvedValue({});

    await sim.tick(100);

    expect(prisma.trenes.update).toHaveBeenCalled();
    expect(sim.getEstado()).toEqual([]);
  });

  it('at station: next edge blocked and replan with no alternative stops the train', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 55,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 55,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });

    const grafoOk = {
      10: [
        { destino: 20, distancia: 0.001 },
        { destino: 30, distancia: 1 }
      ],
      20: [{ destino: 10, distancia: 0.001 }],
      30: [{ destino: 10, distancia: 1 }]
    };

    (encontrarCamino as jest.Mock)
      .mockResolvedValueOnce({
        resultado: { camino: [10, 20] },
        grafo: grafoOk
      })
      .mockResolvedValueOnce({
        resultado: { camino: [10] },
        grafo: grafoOk
      });

    (arcoEstaBloqueadoActivo as jest.Mock).mockImplementation(async (_a: number, b: number) => b === 20);
    (prisma.trenes.update as jest.Mock).mockResolvedValue({});

    await sim.tick(100);

    expect(encontrarCamino).toHaveBeenCalledTimes(2);
    expect(prisma.trenes.update).toHaveBeenCalled();
    expect(sim.getEstado()).toEqual([]);
  });

  it('at station: blocked edge and replan via another edge continues', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 56,
        VelocidadKmh: 3600,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 },
                { idEstacion: 30, Orden: 3 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' },
      { idEstacion: 30, lat: '-34.2', lon: '-56.2' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 56,
      Estado: 'RUNNING',
      VelocidadKmh: 3600
    });

    const grafoVarias = {
      10: [
        { destino: 20, distancia: 5 },
        { destino: 30, distancia: 5 }
      ],
      20: [{ destino: 10, distancia: 5 }],
      30: [{ destino: 10, distancia: 5 }]
    };

    (encontrarCamino as jest.Mock)
      .mockResolvedValueOnce({
        resultado: { camino: [10, 20, 30] },
        grafo: grafoVarias
      })
      .mockResolvedValueOnce({
        resultado: { camino: [10, 30] },
        grafo: grafoVarias
      });

    (arcoEstaBloqueadoActivo as jest.Mock).mockImplementation(async (_a: number, b: number) => b === 20);
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(50);

    expect(encontrarCamino).toHaveBeenCalledTimes(2);
    expect(sim.getEstado()[0]?.siguiente).toBe(30);
  });

  it('at station: edge not found in graph stops the train', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 57,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 57,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (encontrarCamino as jest.Mock).mockResolvedValue({
      resultado: { camino: [10, 20] },
      grafo: { 10: [] }
    });
    (prisma.trenes.update as jest.Mock).mockResolvedValue({});

    await sim.tick(100);

    expect(prisma.trenes.update).toHaveBeenCalled();
    expect(sim.getEstado()).toEqual([]);
  });

  it('tick ignores non-finite VelocidadKmh (NaN)', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 58,
        VelocidadKmh: 80,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.1
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 58,
      Estado: 'RUNNING',
      VelocidadKmh: Number.NaN
    });

    await sim.tick(500);
    expect(prisma.posiciontren_actual.update).not.toHaveBeenCalled();
  });

  it('clears evitarArco when origin no longer matches the edge to avoid', async () => {
    const trenA = {
      idTren: 59,
      VelocidadKmh: 80,
      Estado: 'RUNNING',
      trenruta: [
        {
          idRuta: 1,
          destinoPersonalizadoId: null,
          sentidoInverso: false,
          rutas: {
            rutaestacion: [
              { idEstacion: 10, Orden: 1 },
              { idEstacion: 20, Orden: 2 }
            ]
          }
        }
      ],
      posiciontren_actual: {
        estacionActualId: 10,
        siguienteEstacionId: 20,
        progreso: 0.2
      }
    };
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([trenA]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 59,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(true);
    await sim.tick(10);

    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        ...trenA,
        posiciontren_actual: {
          estacionActualId: 20,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 59,
      Estado: 'RUNNING',
      VelocidadKmh: 80
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (encontrarCamino as jest.Mock).mockResolvedValue({
      resultado: { camino: [20, 10] },
      grafo: {
        20: [{ destino: 10, distancia: 0.01 }],
        10: [{ destino: 20, distancia: 0.01 }]
      }
    });
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(5);

    const calls = (encontrarCamino as jest.Mock).mock.calls as [number, number, { evitarPrimeraArista?: unknown }?][];
    const evitarArgs = calls.map(c => c[2]?.evitarPrimeraArista).filter(Boolean);
    expect(evitarArgs.length).toBe(0);
  });

  it('on station arrival consumes segment and may advance approach-to-main phase (normal mode)', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 60,
        VelocidadKmh: 3600,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 99,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' },
      { idEstacion: 99, lat: '-34.05', lon: '-56.05' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 60,
      Estado: 'RUNNING',
      VelocidadKmh: 3600
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);

    const grafoPeq = {
      99: [{ destino: 10, distancia: 20 }],
      10: [
        { destino: 99, distancia: 20 },
        { destino: 20, distancia: 20 }
      ],
      20: [{ destino: 10, distancia: 20 }]
    };

    (encontrarCamino as jest.Mock).mockImplementation(
      async (origen: number, meta: number) => {
        if (origen === 99 && meta === 10) {
          return { resultado: { camino: [99, 10] }, grafo: grafoPeq };
        }
        if (origen === 10 && meta === 20) {
          return { resultado: { camino: [10, 20] }, grafo: grafoPeq };
        }
        return { resultado: null, grafo: grafoPeq };
      }
    );
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(25_000);
    const trasAcercar = sim.getEstado()[0];
    expect(trasAcercar?.origen).toBe(10);
    expect(trasAcercar?.siguiente).toBeUndefined();

    await sim.tick(1);
    const st = sim.getEstado()[0];
    expect(st?.origen).toBe(10);
    expect(st?.siguiente).toBe(20);
  });

  it('direct mode while moving: replan always uses custom destination as goal', async () => {
    const grafoD = {
      10: [{ destino: 20, distancia: 0.001 }],
      20: [{ destino: 10, distancia: 0.001 }]
    };
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 62,
        VelocidadKmh: 360000,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: null,
            destinoPersonalizadoId: 20,
            sentidoInverso: false,
            rutas: { rutaestacion: [] }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: 20,
          progreso: 0.1
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 62,
      Estado: 'RUNNING',
      VelocidadKmh: 360000
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (encontrarCamino as jest.Mock).mockImplementation(async (_o: number, meta: number) => {
      expect(meta).toBe(20);
      return { resultado: { camino: [10, 20] }, grafo: grafoD };
    });
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    await sim.tick(50);
    expect(encontrarCamino).toHaveBeenCalled();
  });

  it('reverse approach: arriving at last station enables main phase toward the first station', async () => {
    const grafoInv = {
      99: [{ destino: 20, distancia: 0.00002 }],
      20: [
        { destino: 99, distancia: 0.00002 },
        { destino: 10, distancia: 0.00002 }
      ],
      10: [{ destino: 20, distancia: 0.00002 }]
    };
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 63,
        VelocidadKmh: 72000,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: false,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 99,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34.0', lon: '-56.0' },
      { idEstacion: 20, lat: '-34.2', lon: '-56.2' },
      { idEstacion: 99, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 63,
      Estado: 'RUNNING',
      VelocidadKmh: 72000
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (encontrarCamino as jest.Mock).mockImplementation(async (origen: number, meta: number) => {
      if (origen === 99 && meta === 20) {
        return { resultado: { camino: [99, 20] }, grafo: grafoInv };
      }
      if (origen === 20 && meta === 10) {
        return { resultado: { camino: [20, 10] }, grafo: grafoInv };
      }
      return { resultado: { camino: [origen, meta] }, grafo: grafoInv };
    });
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    for (let i = 0; i < 40; i++) {
      await sim.tick(500);
      const st = sim.getEstado()[0];
      if (!st) break;
      if (st.origen === 20 && st.siguiente === undefined) {
        break;
      }
    }

    expect(sim.getEstado()[0]?.origen).toBe(20);

    await sim.tick(200);
    const trasPrincipal = sim.getEstado()[0];
    expect(trasPrincipal?.destino).toBe(10);
    const o = trasPrincipal?.origen;
    expect(o === 10 || o === 20).toBe(true);
    if (o === 20) {
      expect(trasPrincipal?.siguiente).toBe(10);
    }
  });

  it('while moving with segment length: tick applies DB speed when interpolating', async () => {
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
      {
        idTren: 64,
        VelocidadKmh: 100,
        Estado: 'RUNNING',
        trenruta: [
          {
            idRuta: 1,
            destinoPersonalizadoId: null,
            sentidoInverso: true,
            rutas: {
              rutaestacion: [
                { idEstacion: 10, Orden: 1 },
                { idEstacion: 20, Orden: 2 }
              ]
            }
          }
        ],
        posiciontren_actual: {
          estacionActualId: 10,
          siguienteEstacionId: null,
          progreso: 0
        }
      }
    ]);
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 10, lat: '-34', lon: '-56' },
      { idEstacion: 20, lat: '-34.1', lon: '-56.1' }
    ]);
    await sim.recargarCacheEstaciones();
    await sim.inicializarTrenes();

    const grafo = {
      10: [{ destino: 20, distancia: 50 }],
      20: [{ destino: 10, distancia: 50 }]
    };
    (encontrarCamino as jest.Mock).mockResolvedValue({
      resultado: { camino: [10, 20] },
      grafo
    });
    (arcoEstaBloqueadoActivo as jest.Mock).mockResolvedValue(false);
    (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});

    (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
      idTren: 64,
      Estado: 'RUNNING',
      VelocidadKmh: 200
    });

    await sim.tick(10);
    expect(sim.getEstado()[0]?.siguiente).toBe(20);
    expect(prisma.posiciontren_actual.update).toHaveBeenCalled();
  });
});
