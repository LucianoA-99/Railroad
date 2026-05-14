import { Request, Response } from 'express';
import { RutasController } from '../controllers/rutas.controller';
import { prisma } from '../lib/prisma';
import { simulacionService } from '../services/simuladorTick.instance';
import { invalidarCachesEstaciones } from '../services/pathfinding';

jest.mock('../lib/prisma');
jest.mock('../services/simuladorTick.instance');
jest.mock('../services/pathfinding');

describe('RutasController', () => {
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
  });

  describe('getAll', () => {
    it('should return 500 when the database fails', async () => {
      (prisma.rutas.findMany as jest.Mock).mockRejectedValueOnce(new Error('db'));

      await RutasController.getAll(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not load routes' });
    });

    it('should return all routes', async () => {
      const mockRutas = [
        {
          idRutas: 1,
          NombreRuta: 'Ruta 1',
          rutaestacion: [
            {
              Orden: 1,
              idEstacion: 1,
              estaciones: { NombreEstacion: 'Estación A' }
            },
            {
              Orden: 2,
              idEstacion: 2,
              estaciones: { NombreEstacion: 'Estación B' }
            }
          ]
        }
      ];

      (prisma.rutas.findMany as jest.Mock).mockResolvedValue(mockRutas);

      await RutasController.getAll(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            idRutas: 1,
            NombreRuta: 'Ruta 1'
          })
        ])
      );
    });
  });

  describe('getById', () => {
    it('should return a route by ID', async () => {
      const mockRuta = {
        idRutas: 1,
        NombreRuta: 'Ruta 1',
        rutaestacion: [
          {
            Orden: 1,
            idEstacion: 1,
            estaciones: { NombreEstacion: 'Estación A' }
          }
        ]
      };

      mockReq.params = { id: '1' };
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(mockRuta);

      await RutasController.getById(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        idRutas: 1,
        NombreRuta: 'Ruta 1',
        estaciones: [
          { idEstacion: 1, NombreEstacion: 'Estación A', Orden: 1 }
        ]
      });
    });

    it('should return 404 when the route does not exist', async () => {
      mockReq.params = { id: '999' };
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(null);

      await RutasController.getById(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Route not found' });
    });

    it('should return 500 when the database fails', async () => {
      mockReq.params = { id: '1' };
      (prisma.rutas.findUnique as jest.Mock).mockRejectedValueOnce(new Error('db'));

      await RutasController.getById(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not load route' });
    });
  });

  describe('create', () => {
    it('should create a route successfully', async () => {
      mockReq.body = {
        NombreRuta: 'Nueva Ruta',
        idEstaciones: [1, 2, 3]
      };

      const mockRuta = {
        idRutas: 1,
        NombreRuta: 'Nueva Ruta',
        rutaestacion: [
          { Orden: 1, idEstacion: 1, estaciones: { NombreEstacion: 'A' } },
          { Orden: 2, idEstacion: 2, estaciones: { NombreEstacion: 'B' } },
          { Orden: 3, idEstacion: 3, estaciones: { NombreEstacion: 'C' } }
        ]
      };

      (prisma.rutas.create as jest.Mock).mockImplementation(async (data: any) => {
        return { idRutas: 1, NombreRuta: data.data.NombreRuta };
      });

      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 1, lat: '-34', lon: '-58' },
        { idEstacion: 2, lat: '-34.1', lon: '-58.1' },
        { idEstacion: 3, lat: '-34.2', lon: '-58.2' }
      ]);
      (prisma.rutaestacion.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.tramoruta.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.rutaestacion.create as jest.Mock).mockResolvedValue({});
      (prisma.tramoruta.create as jest.Mock).mockResolvedValue({});

      (prisma.rutas.findUniqueOrThrow as jest.Mock).mockResolvedValue(mockRuta);

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({
        NombreRuta: 'Nueva Ruta'
      }));
    });

    it('should fail when NombreRuta is missing', async () => {
      mockReq.body = { idEstaciones: [1, 2] };

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'NombreRuta is required' });
    });

    it('should fail when fewer than 2 stations', async () => {
      mockReq.body = {
        NombreRuta: 'Ruta Inválida',
        idEstaciones: [1]
      };

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'If you send stations, you must send at least 2' 
      });
    });

    it('should reject empty or whitespace-only NombreRuta', async () => {
      mockReq.body = { NombreRuta: '   ', idEstaciones: [1, 2] };

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'NombreRuta is required' });
    });

    it('should create route with name only and no stations', async () => {
      mockReq.body = { NombreRuta: '  Ruta vacía  ' };

      (prisma.rutas.create as jest.Mock).mockResolvedValue({ idRutas: 9, NombreRuta: 'Ruta vacía' });
      const sinEstaciones = {
        idRutas: 9,
        NombreRuta: 'Ruta vacía',
        rutaestacion: []
      };
      (prisma.rutas.findUniqueOrThrow as jest.Mock).mockResolvedValue(sinEstaciones);

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith({
        idRutas: 9,
        NombreRuta: 'Ruta vacía',
        estaciones: []
      });
      expect(invalidarCachesEstaciones).toHaveBeenCalled();
      expect(simulacionService.inicializarTrenes).toHaveBeenCalled();
    });

    it('should return 400 when stations are duplicated', async () => {
      mockReq.body = { NombreRuta: 'Dup', idEstaciones: [1, 1] };

      (prisma.rutas.create as jest.Mock).mockResolvedValue({ idRutas: 3, NombreRuta: 'Dup' });

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Duplicate stations are not allowed on a route'
      });
    });

    it('should return 400 when a station id does not exist', async () => {
      mockReq.body = { NombreRuta: 'X', idEstaciones: [1, 2] };
      (prisma.rutas.create as jest.Mock).mockResolvedValue({ idRutas: 4, NombreRuta: 'X' });
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([{ idEstacion: 1, lat: '-34', lon: '-58' }]);

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'One or more station ids do not exist' });
    });

    it('should return 400 when name violates uniqueness (P2002)', async () => {
      mockReq.body = { NombreRuta: 'Duplicado', idEstaciones: [1, 2] };
      const err = Object.assign(new Error('unique'), { code: 'P2002' });
      (prisma.rutas.create as jest.Mock).mockRejectedValue(err);
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 1, lat: '-34', lon: '-58' },
        { idEstacion: 2, lat: '-34.1', lon: '-58.1' }
      ]);
      (prisma.rutaestacion.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.tramoruta.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.rutaestacion.create as jest.Mock).mockResolvedValue({});
      (prisma.tramoruta.create as jest.Mock).mockResolvedValue({});

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'A route with that name already exists' });
    });

    it('should return 500 on generic create error', async () => {
      mockReq.body = { NombreRuta: 'Y', idEstaciones: [1, 2] };
      (prisma.rutas.create as jest.Mock).mockRejectedValueOnce(new Error('fallo raro'));
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 1, lat: '-34', lon: '-58' },
        { idEstacion: 2, lat: '-34.1', lon: '-58.1' }
      ]);
      (prisma.rutaestacion.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.tramoruta.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.rutaestacion.create as jest.Mock).mockResolvedValue({});
      (prisma.tramoruta.create as jest.Mock).mockResolvedValue({});

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not create route' });
    });
  });

  describe('update', () => {
    it('should update a route', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = {
        NombreRuta: 'Ruta Actualizada',
        idEstaciones: [1, 2, 3]
      };

      const mockUpdated = {
        idRutas: 1,
        NombreRuta: 'Ruta Actualizada',
        rutaestacion: [
          { Orden: 1, idEstacion: 1, estaciones: { NombreEstacion: 'A' } },
          { Orden: 2, idEstacion: 2, estaciones: { NombreEstacion: 'B' } }
        ]
      };

      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([
        { idEstacion: 1, lat: '-34', lon: '-58' },
        { idEstacion: 2, lat: '-34.1', lon: '-58.1' },
        { idEstacion: 3, lat: '-34.2', lon: '-58.2' }
      ]);
      (prisma.rutaestacion.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.tramoruta.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.rutaestacion.create as jest.Mock).mockResolvedValue({});
      (prisma.tramoruta.create as jest.Mock).mockResolvedValue({});
      (prisma.rutas.update as jest.Mock).mockResolvedValue(mockUpdated);

      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(mockUpdated);

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        idRutas: 1,
        NombreRuta: 'Ruta Actualizada',
        estaciones: [
          { idEstacion: 1, NombreEstacion: 'A', Orden: 1 },
          { idEstacion: 2, NombreEstacion: 'B', Orden: 2 }
        ]
      });
    });

    it('should return 404 when the route does not exist', async () => {
      mockReq.params = { id: '999' };
      mockReq.body = { NombreRuta: 'Test' };

      const error = new Error('Not found');
      (error as any).code = 'P2025';
      (prisma.$transaction as jest.Mock).mockImplementationOnce(async (fn: any) => {
        throw error;
      });

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('should update name only when idEstaciones is absent', async () => {
      mockReq.params = { id: '5' };
      mockReq.body = { NombreRuta: '  Solo nombre  ' };

      const actualizada = {
        idRutas: 5,
        NombreRuta: 'Solo nombre',
        rutaestacion: [{ Orden: 1, idEstacion: 1, estaciones: { NombreEstacion: 'A' } }]
      };
      (prisma.rutas.update as jest.Mock).mockResolvedValue(actualizada);
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(actualizada);

      await RutasController.update(mockReq as any, mockRes as any);

      expect(prisma.rutas.update).toHaveBeenCalled();
      expect(prisma.rutaestacion.deleteMany).not.toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ idRutas: 5, NombreRuta: 'Solo nombre' })
      );
    });

    it('should clear stations and segments when idEstaciones is empty array', async () => {
      mockReq.params = { id: '6' };
      mockReq.body = { idEstaciones: [] };

      const actualizada = {
        idRutas: 6,
        NombreRuta: 'R',
        rutaestacion: []
      };
      (prisma.rutaestacion.deleteMany as jest.Mock).mockResolvedValue({ count: 2 });
      (prisma.tramoruta.deleteMany as jest.Mock).mockResolvedValue({ count: 2 });
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(actualizada);

      await RutasController.update(mockReq as any, mockRes as any);

      expect(prisma.rutaestacion.deleteMany).toHaveBeenCalledWith({ where: { idRuta: 6 } });
      expect(prisma.tramoruta.deleteMany).toHaveBeenCalledWith({ where: { idRuta: 6 } });
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ idRutas: 6, estaciones: [] })
      );
    });

    it('should return 400 when update sends a single station', async () => {
      mockReq.params = { id: '7' };
      mockReq.body = { idEstaciones: [1] };

      (prisma.$transaction as jest.Mock).mockImplementationOnce(async (fn: any) => {
        return fn(prisma);
      });

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'If you send stations, you must send at least 2'
      });
    });

    it('should return 404 when route missing after transaction', async () => {
      mockReq.params = { id: '8' };
      mockReq.body = { NombreRuta: 'X' };

      (prisma.rutas.update as jest.Mock).mockResolvedValue({});
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(null);

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Route not found' });
    });

    it('should return 400 when name violates uniqueness on update (P2002)', async () => {
      mockReq.params = { id: '9' };
      mockReq.body = { NombreRuta: 'Clash' };

      const err = Object.assign(new Error('dup'), { code: 'P2002' });
      (prisma.$transaction as jest.Mock).mockImplementationOnce(async () => {
        throw err;
      });

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'A route with that name already exists' });
    });

    it('should return 400 when sync fails due to invalid station on update', async () => {
      mockReq.params = { id: '10' };
      mockReq.body = { idEstaciones: [1, 2] };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([{ idEstacion: 1, lat: '-34', lon: '-58' }]);

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'One or more station ids do not exist' });
    });

    it('should return 500 on generic update error', async () => {
      mockReq.params = { id: '11' };
      mockReq.body = { NombreRuta: 'Z' };
      (prisma.$transaction as jest.Mock).mockImplementationOnce(async () => {
        throw new Error('otro');
      });

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not update route' });
    });
  });

  describe('delete', () => {
    it('should delete a route', async () => {
      mockReq.params = { id: '1' };

      (prisma.rutas.delete as jest.Mock).mockResolvedValue({});

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({ 
        message: 'Route deleted successfully' 
      });
    });

    it('should return 404 when the route does not exist (P2025)', async () => {
      mockReq.params = { id: '404' };
      const err = Object.assign(new Error('not found'), { code: 'P2025' });
      (prisma.rutas.delete as jest.Mock).mockRejectedValueOnce(err);

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Route not found' });
    });

    it('should return 400 when FKs exist (P2003)', async () => {
      mockReq.params = { id: '1' };
      const err = Object.assign(new Error('fk'), { code: 'P2003' });
      (prisma.rutas.delete as jest.Mock).mockRejectedValueOnce(err);

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Cannot delete: trains or other records are linked to this route'
      });
    });

    it('should return 500 on generic delete error', async () => {
      mockReq.params = { id: '1' };
      (prisma.rutas.delete as jest.Mock).mockRejectedValueOnce(new Error('db'));

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not delete route' });
    });
  });
});
