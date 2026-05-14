import { Request, Response } from 'express';
import { TrenesController } from '../controllers/trenes.controller';
import { prisma } from '../lib/prisma';
import { simulacionService } from '../services/simuladorTick.instance';

jest.mock('../../../../packages/database/cjs/geoUtils', () => ({
  calcularDistancia: jest.fn(() => 999)
}));

jest.mock('../lib/prisma');
jest.mock('../services/simuladorTick.instance');

import { calcularDistancia } from '../../../../packages/database/cjs/geoUtils';
const mockCalcularDistancia = calcularDistancia as jest.MockedFunction<typeof calcularDistancia>;

describe('TrenesController', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn().mockImplementation(() => mockRes);
    mockRes = {
      json: mockJson,
      status: mockStatus
    };
    mockReq = {};
    jest.clearAllMocks();
    mockCalcularDistancia.mockImplementation(() => 999);
  });

  describe('getAll', () => {
    it('should return all trains', async () => {
      const mockTrenes = [
        { idTren: 1, Nombre: 'Tren 1', VelocidadKmh: 100, Estado: 'STOPPED' },
        { idTren: 2, Nombre: 'Tren 2', VelocidadKmh: 120, Estado: 'RUNNING' }
      ];

      (prisma.trenes.findMany as jest.Mock).mockResolvedValue(mockTrenes);

      await TrenesController.getAll(mockReq as any, mockRes as any);

      expect(prisma.trenes.findMany).toHaveBeenCalledWith({
        select: {
          idTren: true,
          Nombre: true,
          VelocidadKmh: true,
          Estado: true
        }
      });
      expect(mockJson).toHaveBeenCalledWith({
        trenes: mockTrenes
      });
    });

    it('should return 500 when the database fails', async () => {
      (prisma.trenes.findMany as jest.Mock).mockRejectedValue(new Error('db'));

      await TrenesController.getAll(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not load trains' });
    });
  });

  describe('listForAdmin', () => {
    it('serializes rutaActiva as null when there is no active trenruta', async () => {
      (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
        {
          idTren: 3,
          Nombre: 'T3',
          VelocidadKmh: 40,
          Estado: 'STOPPED',
          posiciontren_actual: null,
          trenruta: []
        }
      ]);

      await TrenesController.listForAdmin(mockReq as any, mockRes as any);

      expect(prisma.trenes.findMany).toHaveBeenCalledWith({
        orderBy: { idTren: 'asc' },
        include: {
          posiciontren_actual: true,
          trenruta: {
            where: { fechafin: null },
            take: 1,
            include: { rutas: true }
          }
        }
      });
      expect(mockJson).toHaveBeenCalledWith([
        expect.objectContaining({ idTren: 3, posicion: null, rutaActiva: null })
      ]);
    });

    it('should respond 500 when Prisma fails', async () => {
      (prisma.trenes.findMany as jest.Mock).mockRejectedValue(new Error('db'));
      await TrenesController.listForAdmin(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not load trains' });
    });

    it('should return serialized trains for admin', async () => {
      const row = {
        idTren: 1,
        Nombre: 'T1',
        VelocidadKmh: 80,
        Estado: 'STOPPED',
        posiciontren_actual: {
          lat: '-34',
          lon: '-56',
          progreso: 0,
          estacionActualId: 1,
          siguienteEstacionId: null
        },
        trenruta: [{ rutas: { idRutas: 2, NombreRuta: 'Ruta A' } }]
      };
      (prisma.trenes.findMany as jest.Mock).mockResolvedValue([row]);

      await TrenesController.listForAdmin(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith([
        expect.objectContaining({
          idTren: 1,
          Nombre: 'T1',
          posicion: expect.objectContaining({ lat: -34, lon: -56 }),
          rutaActiva: { idRutas: 2, NombreRuta: 'Ruta A' }
        })
      ]);
    });
  });

  describe('getByIdAdmin', () => {
    it('should return a train by id', async () => {
      mockReq.params = { id: '7' };
      const row = {
        idTren: 7,
        Nombre: 'T7',
        VelocidadKmh: 90,
        Estado: 'STOPPED',
        posiciontren_actual: null,
        trenruta: []
      };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(row);

      await TrenesController.getByIdAdmin(mockReq as any, mockRes as any);

      expect(prisma.trenes.findUnique).toHaveBeenCalledWith({
        where: { idTren: 7 },
        include: {
          posiciontren_actual: true,
          trenruta: {
            where: { fechafin: null },
            take: 1,
            include: { rutas: true }
          }
        }
      });
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ idTren: 7, Nombre: 'T7', posicion: null })
      );
    });

    it('should respond 500 when Prisma fails', async () => {
      mockReq.params = { id: '1' };
      (prisma.trenes.findUnique as jest.Mock).mockRejectedValue(new Error('db'));
      await TrenesController.getByIdAdmin(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('should return 404 when missing', async () => {
      mockReq.params = { id: '99' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(null);

      await TrenesController.getByIdAdmin(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Train not found' });
    });
  });

  describe('getConEstado', () => {
    it('should return trains with state and direction', async () => {
      const mockTrenes = [
        { idTren: 1, Nombre: 'Tren 1', VelocidadKmh: 100, Estado: 'RUNNING' }
      ];

      (prisma.trenes.findMany as jest.Mock).mockResolvedValue(mockTrenes);
      (simulacionService.getEstado as jest.Mock).mockReturnValue([]);
      (prisma.posiciontren_actual.findMany as jest.Mock).mockResolvedValue([]);

      await TrenesController.getConEstado(mockReq as any, mockRes as any);

      expect(prisma.trenes.findMany).toHaveBeenCalledWith({
        select: { idTren: true, Nombre: true, VelocidadKmh: true, Estado: true }
      });
      expect(prisma.posiciontren_actual.findMany).toHaveBeenCalledWith();
      expect(mockJson).toHaveBeenCalledWith({
        trenes: expect.arrayContaining([
          expect.objectContaining({
            idTren: 1,
            Nombre: 'Tren 1',
            Estado: 'RUNNING'
          })
        ])
      });
    });

    it('uses simulator progress when in-memory state exists', async () => {
      (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
        { idTren: 1, Nombre: 'T1', VelocidadKmh: 100, Estado: 'RUNNING' }
      ]);
      (simulacionService.getEstado as jest.Mock).mockReturnValue([
        { trenId: 1, progreso: 0.42, origen: 1, siguiente: 2, destino: 3 }
      ]);
      (prisma.posiciontren_actual.findMany as jest.Mock).mockResolvedValue([
        { idTren: 1, lat: '-34', lon: '-56', progreso: 0.1 }
      ]);

      await TrenesController.getConEstado(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        trenes: [
          expect.objectContaining({
            posicion: expect.objectContaining({ progreso: 0.42 }),
            direccion: {
              desdeEstacionId: 1,
              haciaEstacionId: 2,
              destinoFinalId: 3
            }
          })
        ]
      });
    });

    it('without simulator uses DB progress and omits direction when not RUNNING', async () => {
      (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
        { idTren: 2, Nombre: 'T2', VelocidadKmh: 50, Estado: 'STOPPED' }
      ]);
      (simulacionService.getEstado as jest.Mock).mockReturnValue([]);
      (prisma.posiciontren_actual.findMany as jest.Mock).mockResolvedValue([
        { idTren: 2, lat: '-35', lon: '-57', progreso: '0.25' }
      ]);

      await TrenesController.getConEstado(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        trenes: [
          expect.objectContaining({
            Estado: 'STOPPED',
            posicion: expect.objectContaining({ progreso: 0.25 }),
            direccion: null
          })
        ]
      });
    });

    it('RUNNING without simulator entry does not expose direction', async () => {
      (prisma.trenes.findMany as jest.Mock).mockResolvedValue([
        { idTren: 3, Nombre: 'T3', VelocidadKmh: 70, Estado: 'RUNNING' }
      ]);
      (simulacionService.getEstado as jest.Mock).mockReturnValue([]);
      (prisma.posiciontren_actual.findMany as jest.Mock).mockResolvedValue([]);

      await TrenesController.getConEstado(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        trenes: [expect.objectContaining({ idTren: 3, direccion: null, posicion: { lat: null, lon: null, progreso: 0 } })]
      });
    });

    it('should respond 500 when Prisma fails', async () => {
      (prisma.trenes.findMany as jest.Mock).mockRejectedValue(new Error('db'));
      await TrenesController.getConEstado(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('create', () => {
    it('should create a train successfully', async () => {
      mockReq.body = {
        Nombre: 'Tren Nuevo',
        VelocidadKmh: 100,
        idEstacionInicial: 1
      };

      const mockEstacion = {
        idEstacion: 1,
        lat: '-34.6037',
        lon: '-58.3816'
      };

      const mockCreated = {
        idTren: 1,
        Nombre: 'Tren Nuevo',
        VelocidadKmh: 100,
        Estado: 'STOPPED',
        posiciontren_actual: {
          lat: '-34.6037',
          lon: '-58.3816',
          progreso: 0
        }
      };

      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue(mockEstacion);
      (prisma.trenes.create as jest.Mock).mockResolvedValue(mockCreated);

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(prisma.estaciones.findUnique).toHaveBeenCalledWith({
        where: { idEstacion: 1 }
      });
      expect(prisma.trenes.create).toHaveBeenCalledWith({
        data: {
          Nombre: 'Tren Nuevo',
          VelocidadKmh: 100,
          Estado: 'STOPPED',
          posiciontren_actual: {
            create: {
              lat: '-34.6037',
              lon: '-58.3816',
              progreso: 0,
              estacionActualId: 1,
              siguienteEstacionId: null
            }
          }
        },
        include: {
          posiciontren_actual: true,
          trenruta: {
            where: { fechafin: null },
            take: 1,
            include: { rutas: true }
          }
        }
      });
      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({
        Nombre: 'Tren Nuevo'
      }));
    });

    it('should fail when name is missing', async () => {
      mockReq.body = { VelocidadKmh: 100 };

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'Name is required' 
      });
    });

    it('resolves Montevideo station by name when idEstacionInicial is missing', async () => {
      mockReq.body = { Nombre: 'Nuevo', VelocidadKmh: 60 };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        {
          idEstacion: 3,
          NombreEstacion: 'Montevideo Central',
          lat: '-34.9',
          lon: '-56.16'
        }
      ]);
      const creado = {
        idTren: 9,
        Nombre: 'Nuevo',
        VelocidadKmh: 60,
        Estado: 'STOPPED',
        posiciontren_actual: {
          lat: '-34.9',
          lon: '-56.16',
          progreso: 0,
          estacionActualId: 3,
          siguienteEstacionId: null
        },
        trenruta: []
      };
      (prisma.trenes.create as jest.Mock).mockResolvedValue(creado);

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(prisma.estaciones.findMany).toHaveBeenCalledWith({
        select: { idEstacion: true, NombreEstacion: true, lat: true, lon: true }
      });
      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({ idTren: 9 }));
    });

    it('treats empty idEstacionInicial as missing and resolves Montevideo', async () => {
      mockReq.body = { Nombre: 'Q', idEstacionInicial: '' };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 5, NombreEstacion: 'Montevideo Norte', lat: '-34', lon: '-56' }
      ]);
      (prisma.trenes.create as jest.Mock).mockResolvedValue({
        idTren: 11,
        Nombre: 'Q',
        VelocidadKmh: 0,
        Estado: 'STOPPED',
        posiciontren_actual: {
          lat: '-34',
          lon: '-56',
          progreso: 0,
          estacionActualId: 5,
          siguienteEstacionId: null
        },
        trenruta: []
      });

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(prisma.estaciones.findUnique).not.toHaveBeenCalled();
      expect(prisma.estaciones.findMany).toHaveBeenCalled();
      expect(mockStatus).toHaveBeenCalledWith(201);
    });

    it('should return 404 when base station is missing', async () => {
      mockReq.body = { Nombre: 'X' };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Montevideo base station was not found in the database'
      });
    });

    it('should return 404 when initial station does not exist', async () => {
      mockReq.body = { Nombre: 'Z', idEstacionInicial: 404 };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue(null);

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'The specified initial station does not exist'
      });
    });

    it('uses VelocidadKmh 0 when omitted from body', async () => {
      mockReq.body = { Nombre: 'SinVel', idEstacionInicial: 1 };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue({
        idEstacion: 1,
        lat: '-34',
        lon: '-56'
      });
      (prisma.trenes.create as jest.Mock).mockResolvedValue({
        idTren: 2,
        Nombre: 'SinVel',
        VelocidadKmh: 0,
        Estado: 'STOPPED',
        posiciontren_actual: {
          lat: '-34',
          lon: '-56',
          progreso: 0,
          estacionActualId: 1,
          siguienteEstacionId: null
        },
        trenruta: []
      });

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(prisma.trenes.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ VelocidadKmh: 0 })
        })
      );
    });

    it('picks Montevideo alphabetically when several exist without Central', async () => {
      mockReq.body = { Nombre: 'N' };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 2, NombreEstacion: 'Montevideo Zona Sur', lat: '-34.9', lon: '-56.1' },
        { idEstacion: 1, NombreEstacion: 'Montevideo Carrasco', lat: '-34.8', lon: '-56.0' }
      ]);
      (prisma.trenes.create as jest.Mock).mockResolvedValue({
        idTren: 3,
        Nombre: 'N',
        VelocidadKmh: 0,
        Estado: 'STOPPED',
        posiciontren_actual: {
          lat: '-34.8',
          lon: '-56.0',
          progreso: 0,
          estacionActualId: 1,
          siguienteEstacionId: null
        },
        trenruta: []
      });

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(prisma.trenes.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            posiciontren_actual: expect.objectContaining({
              create: expect.objectContaining({ estacionActualId: 1 })
            })
          })
        })
      );
    });

    it('should respond 500 when create fails', async () => {
      mockReq.body = { Nombre: 'E', idEstacionInicial: 1 };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue({ idEstacion: 1, lat: '0', lon: '0' });
      (prisma.trenes.create as jest.Mock).mockRejectedValue(new Error('fallo'));

      await TrenesController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ error: 'Internal error', details: 'fallo' })
      );
    });
  });

  describe('update', () => {
    it('should update a train', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = {
        Nombre: 'Tren Actualizado',
        VelocidadKmh: 150
      };

      const existingTren = {
        idTren: 1,
        Nombre: 'Tren Viejo',
        VelocidadKmh: 100,
        Estado: 'STOPPED'
      };

      const updatedTren = {
        idTren: 1,
        Nombre: 'Tren Actualizado',
        VelocidadKmh: 150,
        Estado: 'STOPPED'
      };

      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce(existingTren)
        .mockResolvedValueOnce({
          ...updatedTren,
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue(updatedTren);
      (prisma.trenruta.updateMany as jest.Mock).mockResolvedValue({ count: 0 });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalled();
    });

    it('should return 404 when the train does not exist', async () => {
      mockReq.params = { id: '999' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(null);

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Train not found' });
    });

    it('should validate invalid speed', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { VelocidadKmh: -10 };

      const existingTren = { idTren: 1, Nombre: 'Tren', VelocidadKmh: 100, Estado: 'STOPPED' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(existingTren);

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('rejects non-finite VelocidadKmh', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { VelocidadKmh: Number.NaN };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        idTren: 1,
        Nombre: 'T',
        VelocidadKmh: 10,
        Estado: 'STOPPED'
      });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('accepts lowercase velocidadKmh alias', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { velocidadKmh: 88 };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 10, Estado: 'STOPPED' })
        .mockResolvedValueOnce({
          idTren: 1,
          Nombre: 'T',
          VelocidadKmh: 88,
          Estado: 'STOPPED',
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ idTren: 1, VelocidadKmh: 88 });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(prisma.trenes.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ VelocidadKmh: 88 }) })
      );
    });

    it('should validate invalid state', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { Estado: 'INVALID_STATE' };

      const existingTren = { idTren: 1, Nombre: 'Tren', VelocidadKmh: 100, Estado: 'STOPPED' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(existingTren);

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should reject body with no updatable fields', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = {};
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        idTren: 1,
        Nombre: 'T',
        VelocidadKmh: 10,
        Estado: 'STOPPED'
      });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'No fields to update' });
    });

    it('accepts lowercase nombre field', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { nombre: 'Otro' };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 10, Estado: 'STOPPED' })
        .mockResolvedValueOnce({
          idTren: 1,
          Nombre: 'Otro',
          VelocidadKmh: 10,
          Estado: 'STOPPED',
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({
        idTren: 1,
        Nombre: 'Otro',
        VelocidadKmh: 10,
        Estado: 'STOPPED'
      });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({ Nombre: 'Otro' }));
    });

    it('when moving to STOPPED closes active route inside transaction', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { Estado: 'STOPPED' };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 10, Estado: 'RUNNING' })
        .mockResolvedValueOnce({
          idTren: 1,
          Nombre: 'T',
          VelocidadKmh: 10,
          Estado: 'STOPPED',
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({
        idTren: 1,
        Estado: 'STOPPED'
      });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(prisma.trenruta.updateMany).toHaveBeenCalledWith({
        where: { idTren: 1, fechafin: null },
        data: { fechafin: expect.any(Date) }
      });
      expect(simulacionService.eliminarTrenDeMemoria).toHaveBeenCalledWith(1);
    });

    it('when moving to RUNNING reinitializes trains in simulation', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { Estado: 'RUNNING' };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 10, Estado: 'STOPPED' })
        .mockResolvedValueOnce({
          idTren: 1,
          Nombre: 'T',
          VelocidadKmh: 10,
          Estado: 'RUNNING',
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ idTren: 1, Estado: 'RUNNING' });
      (simulacionService.inicializarTrenes as jest.Mock).mockResolvedValue(undefined);

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(simulacionService.inicializarTrenes).toHaveBeenCalled();
    });

    it('truncates VelocidadKmh toward integer', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { VelocidadKmh: 99.9 };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 10, Estado: 'STOPPED' })
        .mockResolvedValueOnce({
          idTren: 1,
          Nombre: 'T',
          VelocidadKmh: 99,
          Estado: 'STOPPED',
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ idTren: 1, VelocidadKmh: 99 });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(prisma.trenes.update).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ VelocidadKmh: 99 }) })
      );
    });

    it('when moving to PAUSED removes train from memory without reinitializing', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { Estado: 'PAUSED' };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 10, Estado: 'RUNNING' })
        .mockResolvedValueOnce({
          idTren: 1,
          Nombre: 'T',
          VelocidadKmh: 10,
          Estado: 'PAUSED',
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ idTren: 1, Estado: 'PAUSED' });

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(simulacionService.eliminarTrenDeMemoria).toHaveBeenCalledWith(1);
      expect(simulacionService.inicializarTrenes).not.toHaveBeenCalled();
    });

    it('only changes speed in RUNNING and reinitializes simulation', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { VelocidadKmh: 120 };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 80, Estado: 'RUNNING' })
        .mockResolvedValueOnce({
          idTren: 1,
          Nombre: 'T',
          VelocidadKmh: 120,
          Estado: 'RUNNING',
          posiciontren_actual: null,
          trenruta: []
        });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ idTren: 1, VelocidadKmh: 120 });
      (simulacionService.inicializarTrenes as jest.Mock).mockResolvedValue(undefined);

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(simulacionService.inicializarTrenes).toHaveBeenCalled();
    });

    it('when second findUnique fails returns object updated in transaction', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { Nombre: 'SoloTx' };
      const updated = { idTren: 1, Nombre: 'SoloTx', VelocidadKmh: 10, Estado: 'STOPPED' };
      (prisma.trenes.findUnique as jest.Mock)
        .mockResolvedValueOnce({ idTren: 1, Nombre: 'T', VelocidadKmh: 10, Estado: 'STOPPED' })
        .mockResolvedValueOnce(null);
      (prisma.trenes.update as jest.Mock).mockResolvedValue(updated);

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(updated);
    });

    it('should respond 500 when the transaction fails', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { Nombre: 'x' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        idTren: 1,
        Nombre: 'T',
        VelocidadKmh: 10,
        Estado: 'STOPPED'
      });
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('tx'));

      await TrenesController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('updateEstado', () => {
    it('should update train state', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { estado: 'RUNNING' };

      const mockTren = { idTren: 1, Nombre: 'Tren', Estado: 'STOPPED' };

      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(mockTren);
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ ...mockTren, Estado: 'RUNNING' });

      await TrenesController.updateEstado(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalled();
    });

    it('should fail with invalid state', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { estado: 'INVALID' };

      await TrenesController.updateEstado(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should fail when state is missing', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = {};

      await TrenesController.updateEstado(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'The "estado" field is required in the body' 
      });
    });

    it('should return 404 when the train does not exist', async () => {
      mockReq.params = { id: '404' };
      mockReq.body = { estado: 'RUNNING' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(null);

      await TrenesController.updateEstado(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('PAUSED removes train from memory', async () => {
      mockReq.params = { id: '2' };
      mockReq.body = { estado: 'PAUSED' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({ idTren: 2, Estado: 'RUNNING' });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ idTren: 2, Estado: 'PAUSED' });

      await TrenesController.updateEstado(mockReq as any, mockRes as any);

      expect(simulacionService.eliminarTrenDeMemoria).toHaveBeenCalledWith(2);
    });

    it('STOPPED closes active route with updateMany inside transaction', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { estado: 'STOPPED' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({ idTren: 1, Estado: 'RUNNING' });
      (prisma.trenes.update as jest.Mock).mockResolvedValue({ idTren: 1, Estado: 'STOPPED' });

      await TrenesController.updateEstado(mockReq as any, mockRes as any);

      expect(prisma.trenruta.updateMany).toHaveBeenCalledWith({
        where: { idTren: 1, fechafin: null },
        data: { fechafin: expect.any(Date) }
      });
      expect(simulacionService.eliminarTrenDeMemoria).toHaveBeenCalledWith(1);
    });

    it('should respond 500 when the transaction fails', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { estado: 'STOPPED' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({ idTren: 1, Estado: 'RUNNING' });
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('tx'));

      await TrenesController.updateEstado(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('delete', () => {
    it('should delete a train', async () => {
      mockReq.params = { id: '1' };

      const mockTren = {
        idTren: 1,
        Nombre: 'Tren',
        Estado: 'STOPPED',
        trenruta: []
      };

      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(mockTren);

      await TrenesController.delete(mockReq as any, mockRes as any);

      expect(prisma.trenes.findUnique).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { idTren: 1 },
          include: {
            trenruta: {
              where: {
                fechainicio: { lte: expect.any(Date) },
                OR: [{ fechafin: null }, { fechafin: { gte: expect.any(Date) } }]
              }
            }
          }
        })
      );
      expect(prisma.posiciontren_actual.deleteMany).toHaveBeenCalledWith({ where: { idTren: 1 } });
      expect(prisma.trenruta.deleteMany).toHaveBeenCalledWith({ where: { idTren: 1 } });
      expect(prisma.trenes.delete).toHaveBeenCalledWith({ where: { idTren: 1 } });
      expect(mockJson).toHaveBeenCalledWith({
        message: expect.stringContaining('removed')
      });
    });

    it('should fail when the train is moving', async () => {
      mockReq.params = { id: '1' };

      const mockTren = {
        idTren: 1,
        Nombre: 'Tren',
        Estado: 'RUNNING',
        trenruta: []
      };

      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(mockTren);

      await TrenesController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should return 404 when the train does not exist', async () => {
      mockReq.params = { id: '999' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue(null);

      await TrenesController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('does not allow delete when active route exists even if stopped', async () => {
      mockReq.params = { id: '2' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        idTren: 2,
        Nombre: 'T',
        Estado: 'STOPPED',
        trenruta: [{ idTrenRuta: 1 }]
      });

      await TrenesController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('active route')
        })
      );
    });

    it('detail when RUNNING indicates moving', async () => {
      mockReq.params = { id: '3' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        idTren: 3,
        Estado: 'RUNNING',
        trenruta: []
      });
      await TrenesController.delete(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ detail: 'Current state: moving' })
      );
    });

    it('should respond 500 when delete transaction fails', async () => {
      mockReq.params = { id: '1' };
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        idTren: 1,
        Estado: 'STOPPED',
        trenruta: []
      });
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('tx'));

      await TrenesController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('despachar', () => {
    beforeEach(() => {
      (simulacionService.inicializarTrenes as jest.Mock).mockResolvedValue(undefined);
      (simulacionService.eliminarTrenDeMemoria as jest.Mock).mockImplementation(() => {});
    });

    it('rejects non-numeric train id', async () => {
      mockReq.body = { idTren: Number.NaN };

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('rejects reverse direction and custom destination together', async () => {
      mockReq.body = { idTren: 1, sentidoInverso: true, haciaMontevideo: true };

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('dispatches toward destination station by id', async () => {
      mockReq.body = { idTren: 1, destinoEstacionId: 10 };
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        const id = args.where.idEstacion;
        if (id === 10) {
          return Promise.resolve({
            idEstacion: 10,
            NombreEstacion: 'Destino',
            lat: '-34.9',
            lon: '-56.2'
          });
        }
        if (id === 3) {
          return Promise.resolve({ idEstacion: 3, NombreEstacion: 'Otra', lat: '-33', lon: '-55' });
        }
        return Promise.resolve(null);
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T1',
        posiciontren_actual: {
          estacionActualId: 3,
          lat: '-33',
          lon: '-55'
        }
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.create as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ message: 'Train dispatched successfully' })
      );
      expect(simulacionService.eliminarTrenDeMemoria).toHaveBeenCalledWith(1);
      expect(simulacionService.inicializarTrenes).toHaveBeenCalled();
    });

    it('parses sentidoInverso string as truthy', async () => {
      mockReq.body = { idTren: 1, idRuta: 5, sentidoInverso: 'yes' };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({
        estacionActualId: 10
      });
      const rutaConEstaciones = {
        idRutas: 5,
        rutaestacion: [
          { idEstacion: 10, Orden: 1, estaciones: { lat: '-34', lon: '-56' } },
          { idEstacion: 20, Orden: 2, estaciones: { lat: '-34.1', lon: '-56.1' } }
        ]
      };
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(rutaConEstaciones);
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.upsert as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({ message: 'Train dispatched successfully' }));
    });

    it('rejects Invalid idRuta', async () => {
      mockReq.body = { idTren: 1, idRuta: 'x', sentidoInverso: false };
      await TrenesController.despachar(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Invalid idRuta',
        details: 'Must be a route id >= 1.'
      });
    });

    it('parses sentidoInverso numeric 0 as false', async () => {
      mockReq.body = { idTren: 1, idRuta: 2, sentidoInverso: 0 };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ estacionActualId: 5 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 2,
        rutaestacion: [
          { idEstacion: 1, Orden: 1, estaciones: { lat: '-33', lon: '-55' } },
          { idEstacion: 5, Orden: 2, estaciones: { lat: '-34', lon: '-56' } }
        ]
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.upsert as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({ message: 'Train dispatched successfully' }));
    });

    it('parses sentidoInverso string "false" as false', async () => {
      mockReq.body = { idTren: 1, idRuta: 2, sentidoInverso: 'false' };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ estacionActualId: 5 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 2,
        rutaestacion: [
          { idEstacion: 1, Orden: 1, estaciones: { lat: '-33', lon: '-55' } },
          { idEstacion: 5, Orden: 2, estaciones: { lat: '-34', lon: '-56' } }
        ]
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.upsert as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          dispatch: expect.objectContaining({ mode: 'normal' })
        })
      );
    });

    it('haciaMontevideo true resolves station and dispatches', async () => {
      mockReq.body = { idTren: 1, haciaMontevideo: true };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 3, NombreEstacion: 'Montevideo Sur', lat: '-34.9', lon: '-56.2' }
      ]);
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T1',
        posiciontren_actual: { estacionActualId: 9, lat: '-32', lon: '-54' }
      });
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        if (args.where.idEstacion === 3) {
          return Promise.resolve({ idEstacion: 3, NombreEstacion: 'MV', lat: '-34.9', lon: '-56.2' });
        }
        return Promise.resolve(null);
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.create as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          dispatch: expect.objectContaining({
            mode: 'hacia_destino',
            customDestinationStationId: 3
          })
        })
      );
    });

    it('still returns 200 if inicializarTrenes throws after dispatch', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
      mockReq.body = { idTren: 1, idRuta: 2, sentidoInverso: 0 };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ estacionActualId: 5 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 2,
        rutaestacion: [
          { idEstacion: 1, Orden: 1, estaciones: { lat: '-33', lon: '-55' } },
          { idEstacion: 5, Orden: 2, estaciones: { lat: '-34', lon: '-56' } }
        ]
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.upsert as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});
      (simulacionService.inicializarTrenes as jest.Mock).mockRejectedValueOnce(new Error('sim'));

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({ message: 'Train dispatched successfully' }));
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
    });

    it('rejects normal mode without idRuta', async () => {
      mockReq.body = { idTren: 1, sentidoInverso: false };
      await TrenesController.despachar(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ details: 'For normal or reverse mode, idRuta is required.' })
      );
    });

    it('rejects non-existent destinationStationId', async () => {
      mockReq.body = { idTren: 1, destinoEstacionId: 999 };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue(null);

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'destinationStationId does not exist' });
    });

    it('rejects toward Montevideo without candidate stations', async () => {
      mockReq.body = { idTren: 1, haciaMontevideo: true };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('Montevideo')
        })
      );
    });

    it('rejects when train is already at destination by id', async () => {
      mockReq.body = { idTren: 1, destinoEstacionId: 10 };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue({
        idEstacion: 10,
        NombreEstacion: 'Fin',
        lat: '-34',
        lon: '-56'
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T1',
        posiciontren_actual: {
          estacionActualId: 10,
          lat: '-34',
          lon: '-56'
        }
      });

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'T1 (#1) is already at Fin.'
      });
    });

    it('rejects when current station name matches destination (different ids)', async () => {
      mockReq.body = { idTren: 1, destinoEstacionId: 10 };
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        const id = args.where.idEstacion;
        if (id === 10) {
          return Promise.resolve({
            idEstacion: 10,
            NombreEstacion: 'Terminal A',
            lat: '-34',
            lon: '-56'
          });
        }
        if (id === 99) {
          return Promise.resolve({ idEstacion: 99, NombreEstacion: '  TERMINAL   a  ' });
        }
        return Promise.resolve(null);
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'Tnom',
        posiciontren_actual: {
          estacionActualId: 99,
          lat: '-33',
          lon: '-55'
        }
      });

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Tnom (#1) is already at Terminal A.'
      });
    });

    it('rejects when position is within destination threshold', async () => {
      mockCalcularDistancia.mockReturnValue(0.5);
      mockReq.body = { idTren: 2, destinoEstacionId: 10 };
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        if (args.where.idEstacion === 10) {
          return Promise.resolve({
            idEstacion: 10,
            NombreEstacion: 'Cerca',
            lat: '-34',
            lon: '-56'
          });
        }
        return Promise.resolve(null);
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T2',
        posiciontren_actual: {
          estacionActualId: 3,
          lat: '-34.001',
          lon: '-56.001'
        }
      });

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'T2 (#2) is already at Cerca (position matches destination).'
      });
    });

    it('rejects normal mode when already at first station', async () => {
      mockReq.body = { idTren: 1, idRuta: 9, sentidoInverso: false };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ estacionActualId: 10 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 9,
        rutaestacion: [
          { idEstacion: 10, Orden: 1 },
          { idEstacion: 20, Orden: 2 }
        ]
      });

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('first station')
        })
      );
    });

    it('rejects reverse mode when already at end of line', async () => {
      mockReq.body = { idTren: 1, idRuta: 9, sentidoInverso: true };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ estacionActualId: 20 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 9,
        rutaestacion: [
          { idEstacion: 10, Orden: 1 },
          { idEstacion: 20, Orden: 2 }
        ]
      });

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('end of this route')
        })
      );
    });

    it('updates existing trenruta on dispatch', async () => {
      mockReq.body = { idTren: 7, idRuta: 3, sentidoInverso: false };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ estacionActualId: 5 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 3,
        rutaestacion: [
          { idEstacion: 1, Orden: 1, estaciones: { lat: '-33', lon: '-55' } },
          { idEstacion: 5, Orden: 2, estaciones: { lat: '-34', lon: '-56' } }
        ]
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue({ idTrenRuta: 99 });
      (prisma.trenruta.update as jest.Mock).mockResolvedValue({});
      (prisma.posiciontren_actual.upsert as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(prisma.trenruta.update).toHaveBeenCalled();
    });

    it('hacia_destino with existing position only resets progress', async () => {
      mockReq.body = { idTren: 4, destinoEstacionId: 8 };
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        if (args.where.idEstacion === 8) {
          return Promise.resolve({
            idEstacion: 8,
            NombreEstacion: 'D8',
            lat: '-35',
            lon: '-57'
          });
        }
        return Promise.resolve(null);
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T4',
        posiciontren_actual: {
          estacionActualId: 1,
          lat: '-33',
          lon: '-55'
        }
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ idTren: 4 });
      (prisma.posiciontren_actual.update as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(prisma.posiciontren_actual.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { idTren: 4 },
          data: expect.objectContaining({ progreso: 0, siguienteEstacionId: null })
        })
      );
    });

    it('should respond 500 when dispatch transaction fails', async () => {
      mockReq.body = { idTren: 1, idRuta: 1, sentidoInverso: false };
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue({ estacionActualId: 99 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue({
        idRutas: 1,
        rutaestacion: [{ idEstacion: 1, Orden: 1 }]
      });
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('tx rota'));

      await TrenesController.despachar(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ error: 'Could not dispatch train', details: 'tx rota' })
      );
    });
  });

  describe('despacharVariosHaciaDestino', () => {
    beforeEach(() => {
      (simulacionService.inicializarTrenes as jest.Mock).mockResolvedValue(undefined);
      (simulacionService.eliminarTrenDeMemoria as jest.Mock).mockImplementation(() => {});
    });

    it('rejects empty list', async () => {
      mockReq.body = { idTrenes: [] };

      await TrenesController.despacharVariosHaciaDestino(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('dispatches several trains toward same destination', async () => {
      mockReq.body = { idTrenes: [1, 2], destinoEstacionId: 5 };
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        if (args.where.idEstacion === 5) {
          return Promise.resolve({ idEstacion: 5, NombreEstacion: 'MV', lat: '-34', lon: '-56' });
        }
        return Promise.resolve(null);
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T',
        posiciontren_actual: { estacionActualId: 9, lat: '-32', lon: '-54' }
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.create as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despacharVariosHaciaDestino(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Batch dispatch finished',
          results: expect.arrayContaining([
            expect.objectContaining({ trainId: 1, ok: true }),
            expect.objectContaining({ trainId: 2, ok: true })
          ])
        })
      );
    });

    it('without destinationStationId resolves Montevideo by name', async () => {
      mockReq.body = { idTrenes: [1] };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 3, NombreEstacion: 'Montevideo Central', lat: '-34.9', lon: '-56.2' }
      ]);
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        if (args.where.idEstacion === 3) {
          return Promise.resolve({ idEstacion: 3, lat: '-34.9', lon: '-56.2' });
        }
        return Promise.resolve(null);
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T',
        posiciontren_actual: { estacionActualId: 9, lat: '-32', lon: '-54' }
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.create as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});

      await TrenesController.despacharVariosHaciaDestino(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          destinationStationId: 3,
          results: [expect.objectContaining({ trainId: 1, ok: true })]
        })
      );
    });

    it('rejects invalid idRuta in batch', async () => {
      mockReq.body = { idTrenes: [1], idRuta: 'no-num' };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue({ idEstacion: 1 });

      await TrenesController.despacharVariosHaciaDestino(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Invalid idRuta',
        details: 'Must be a route id >= 1.'
      });
    });

    it('rejects non-existent destinationStationId in batch', async () => {
      mockReq.body = { idTrenes: [1], destinoEstacionId: 999 };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue(null);

      await TrenesController.despacharVariosHaciaDestino(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('marks error on one train when its transaction fails', async () => {
      mockReq.body = { idTrenes: [1], destinoEstacionId: 50 };
      (prisma.estaciones.findUnique as jest.Mock).mockImplementation((args: { where: { idEstacion: number } }) => {
        if (args.where.idEstacion === 50) {
          return Promise.resolve({
            idEstacion: 50,
            NombreEstacion: 'Lejos',
            lat: '-35',
            lon: '-57'
          });
        }
        return Promise.resolve(null);
      });
      (prisma.trenes.findUnique as jest.Mock).mockResolvedValue({
        Nombre: 'T',
        posiciontren_actual: { estacionActualId: 9, lat: '-32', lon: '-54' }
      });
      (prisma.trenruta.findFirst as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.posiciontren_actual.create as jest.Mock).mockResolvedValue({});
      (prisma.trenes.update as jest.Mock).mockResolvedValue({});
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('fallo tx'));

      await TrenesController.despacharVariosHaciaDestino(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          results: [expect.objectContaining({ trainId: 1, ok: false, error: 'fallo tx' })]
        })
      );
    });

    it('should respond 500 when it fails before the loop', async () => {
      mockReq.body = { idTrenes: [1] };
      (prisma.estaciones.findMany as jest.Mock).mockRejectedValue(new Error('db'));

      await TrenesController.despacharVariosHaciaDestino(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('pausarSimulacion', () => {
    it('should pause the simulation service', async () => {
      (simulacionService.pausarSimulacion as jest.Mock).mockImplementation(() => {});

      await TrenesController.pausarSimulacion(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        message: 'Simulation paused globally'
      });
    });

    it('should respond 500 when the service throws', async () => {
      (simulacionService.pausarSimulacion as jest.Mock).mockImplementation(() => {
        throw new Error('x');
      });

      await TrenesController.pausarSimulacion(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('reanudarSimulacion', () => {
    it('should resume the simulation service', async () => {
      (simulacionService.reanudarSimulacion as jest.Mock).mockImplementation(() => {});

      await TrenesController.reanudarSimulacion(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        message: 'Simulation resumed'
      });
    });

    it('should respond 500 when the service throws', async () => {
      (simulacionService.reanudarSimulacion as jest.Mock).mockImplementation(() => {
        throw new Error('x');
      });

      await TrenesController.reanudarSimulacion(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });
});
