import { Request, Response } from 'express';
import { getMapaData } from '../controllers/mapa.controller';
import { prisma } from '../lib/prisma';

jest.mock('../lib/prisma');

describe('getMapaData', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn().mockImplementation(() => mockRes);
    mockRes = { json: mockJson, status: mockStatus };
    mockReq = {};
    jest.clearAllMocks();
  });

  it('debería devolver estaciones, recorridos y tramos bloqueados deduplicados', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 1, NombreEstacion: 'A', lat: '-34', lon: '-58', Accesible: true }
    ]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([
      {
        idRutas: 1,
        NombreRuta: 'L1',
        rutaestacion: [
          { estaciones: { NombreEstacion: 'A' } },
          { estaciones: { NombreEstacion: 'B' } }
        ]
      }
    ]);

    const ahora = new Date();
    (prisma.eventotramo.findMany as jest.Mock).mockResolvedValue([
      {
        idEventoTramo: 1,
        bloqueaPaso: true,
        eventos: { tipo: 'obra', fechainicio: ahora, fechafin: null },
        tramoruta: {
          idEstacionInicio: 1,
          idEstacionFin: 2,
          EstacionInicio: { lat: '-34.0', lon: '-58.0' },
          EstacionFin: { lat: '-34.1', lon: '-58.1' }
        }
      },
      {
        idEventoTramo: 2,
        bloqueaPaso: true,
        eventos: { tipo: 'otro', fechainicio: ahora, fechafin: null },
        tramoruta: {
          idEstacionInicio: 2,
          idEstacionFin: 1,
          EstacionInicio: { lat: '-34.1', lon: '-58.1' },
          EstacionFin: { lat: '-34.0', lon: '-58.0' }
        }
      }
    ]);

    await getMapaData(mockReq as any, mockRes as any);

    expect(prisma.estaciones.findMany).toHaveBeenCalledWith();
    expect(prisma.rutas.findMany).toHaveBeenCalledWith({
      include: {
        rutaestacion: {
          orderBy: { Orden: 'asc' },
          include: { estaciones: true }
        }
      }
    });
    expect(prisma.eventotramo.findMany).toHaveBeenCalledWith({
      where: {
        bloqueaPaso: true,
        eventos: {
          fechainicio: { lte: expect.any(Date) },
          OR: [{ fechafin: null }, { fechafin: { gte: expect.any(Date) } }]
        }
      },
      include: {
        eventos: true,
        tramoruta: {
          include: {
            EstacionInicio: true,
            EstacionFin: true
          }
        }
      }
    });
    expect(mockJson).toHaveBeenCalledWith({
      estaciones: [
        expect.objectContaining({
          idEstacion: 1,
          lat: -34,
          lon: -58,
          Accesible: true
        })
      ],
      recorridos: [
        {
          idRuta: 1,
          nombre: 'L1',
          estaciones: ['A', 'B']
        }
      ],
      tramosBloqueados: [
        expect.objectContaining({
          idEventoTramo: 1,
          tipoEvento: 'obra',
          desde: [-34, -58],
          hasta: [-34.1, -58.1]
        })
      ]
    });
    expect((mockJson.mock.calls[0][0] as { tramosBloqueados: unknown[] }).tramosBloqueados).toHaveLength(1);
  });

  it('debería retornar 500 si prisma falla', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockRejectedValue(new Error('db'));

    await getMapaData(mockReq as any, mockRes as any);

    expect(mockStatus).toHaveBeenCalledWith(500);
    expect(mockJson).toHaveBeenCalledWith({ error: 'Error interno del servidor' });
  });

  it('debería manejar listas vacías', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.eventotramo.findMany as jest.Mock).mockResolvedValue([]);

    await getMapaData(mockReq as any, mockRes as any);

    expect(mockJson).toHaveBeenCalledWith({
      estaciones: [],
      recorridos: [],
      tramosBloqueados: []
    });
  });

  it('debería retornar 500 si fallan las rutas', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.rutas.findMany as jest.Mock).mockRejectedValueOnce(new Error('db'));

    await getMapaData(mockReq as any, mockRes as any);

    expect(mockStatus).toHaveBeenCalledWith(500);
    expect(mockJson).toHaveBeenCalledWith({ error: 'Error interno del servidor' });
  });

  it('debería retornar 500 si fallan los eventos de tramo', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.eventotramo.findMany as jest.Mock).mockRejectedValueOnce(new Error('db'));

    await getMapaData(mockReq as any, mockRes as any);

    expect(mockStatus).toHaveBeenCalledWith(500);
  });

  it('debería serializar estaciones y recorridos con números', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 2, NombreEstacion: 'B', lat: '-35', lon: '-59', Accesible: false }
    ]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([
      {
        idRutas: 9,
        NombreRuta: 'R9',
        rutaestacion: []
      }
    ]);
    (prisma.eventotramo.findMany as jest.Mock).mockResolvedValue([]);

    await getMapaData(mockReq as any, mockRes as any);

    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        estaciones: [
          expect.objectContaining({
            idEstacion: 2,
            lat: -35,
            lon: -59,
            Accesible: false
          })
        ],
        recorridos: [{ idRuta: 9, nombre: 'R9', estaciones: [] }]
      })
    );
  });

  it('debería deduplicar tramo con id inicio mayor que fin (par canónico)', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([]);
    const ahora = new Date();
    (prisma.eventotramo.findMany as jest.Mock).mockResolvedValue([
      {
        idEventoTramo: 1,
        bloqueaPaso: true,
        eventos: { tipo: 'a', fechainicio: ahora, fechafin: null },
        tramoruta: {
          idEstacionInicio: 50,
          idEstacionFin: 10,
          EstacionInicio: { lat: '-1', lon: '-2' },
          EstacionFin: { lat: '-3', lon: '-4' }
        }
      },
      {
        idEventoTramo: 2,
        bloqueaPaso: true,
        eventos: { tipo: 'b', fechainicio: ahora, fechafin: null },
        tramoruta: {
          idEstacionInicio: 10,
          idEstacionFin: 50,
          EstacionInicio: { lat: '-9', lon: '-9' },
          EstacionFin: { lat: '-9', lon: '-9' }
        }
      }
    ]);

    await getMapaData(mockReq as any, mockRes as any);

    const body = mockJson.mock.calls[0][0] as { tramosBloqueados: { idEventoTramo: number }[] };
    expect(body.tramosBloqueados).toHaveLength(1);
    expect(body.tramosBloqueados[0].idEventoTramo).toBe(1);
  });

  it('par canónico con id inicio menor que fin (rama a < b)', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([]);
    const ahora = new Date();
    (prisma.eventotramo.findMany as jest.Mock).mockResolvedValue([
      {
        idEventoTramo: 7,
        bloqueaPaso: true,
        eventos: { tipo: 'obra', fechainicio: ahora, fechafin: null },
        tramoruta: {
          idEstacionInicio: 2,
          idEstacionFin: 9,
          EstacionInicio: { lat: '-10', lon: '-20' },
          EstacionFin: { lat: '-11', lon: '-21' }
        }
      }
    ]);

    await getMapaData(mockReq as any, mockRes as any);

    const body = mockJson.mock.calls[0][0] as { tramosBloqueados: { desde: number[] }[] };
    expect(body.tramosBloqueados).toHaveLength(1);
    expect(body.tramosBloqueados[0].desde).toEqual([-10, -20]);
  });

  it('incluye Accesible aunque venga null en DB', async () => {
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
      { idEstacion: 1, NombreEstacion: 'X', lat: '0', lon: '0', Accesible: null }
    ]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.eventotramo.findMany as jest.Mock).mockResolvedValue([]);

    await getMapaData(mockReq as any, mockRes as any);

    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        estaciones: [expect.objectContaining({ idEstacion: 1, Accesible: null })]
      })
    );
  });
});
