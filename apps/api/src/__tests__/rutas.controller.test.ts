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
    it('debería retornar 500 si la base falla', async () => {
      (prisma.rutas.findMany as jest.Mock).mockRejectedValueOnce(new Error('db'));

      await RutasController.getAll(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error al obtener rutas' });
    });

    it('debería retornar todas las rutas', async () => {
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
    it('debería retornar una ruta por ID', async () => {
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

    it('debería retornar 404 si la ruta no existe', async () => {
      mockReq.params = { id: '999' };
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(null);

      await RutasController.getById(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Ruta no encontrada' });
    });

    it('debería retornar 500 si la base falla', async () => {
      mockReq.params = { id: '1' };
      (prisma.rutas.findUnique as jest.Mock).mockRejectedValueOnce(new Error('db'));

      await RutasController.getById(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error al obtener la ruta' });
    });
  });

  describe('create', () => {
    it('debería crear una ruta exitosamente', async () => {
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

    it('debería fallar si no se proporciona NombreRuta', async () => {
      mockReq.body = { idEstaciones: [1, 2] };

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'NombreRuta es obligatorio' });
    });

    it('debería fallar si hay menos de 2 estaciones', async () => {
      mockReq.body = {
        NombreRuta: 'Ruta Inválida',
        idEstaciones: [1]
      };

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'Si indicás estaciones, deben ser al menos 2' 
      });
    });

    it('debería rechazar NombreRuta vacío o solo espacios', async () => {
      mockReq.body = { NombreRuta: '   ', idEstaciones: [1, 2] };

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'NombreRuta es obligatorio' });
    });

    it('debería crear ruta solo con nombre sin estaciones', async () => {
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

    it('debería retornar 400 si hay estaciones duplicadas', async () => {
      mockReq.body = { NombreRuta: 'Dup', idEstaciones: [1, 1] };

      (prisma.rutas.create as jest.Mock).mockResolvedValue({ idRutas: 3, NombreRuta: 'Dup' });

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'No puede haber estaciones duplicadas en la ruta'
      });
    });

    it('debería retornar 400 si algún id de estación no existe', async () => {
      mockReq.body = { NombreRuta: 'X', idEstaciones: [1, 2] };
      (prisma.rutas.create as jest.Mock).mockResolvedValue({ idRutas: 4, NombreRuta: 'X' });
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([{ idEstacion: 1, lat: '-34', lon: '-58' }]);

      await RutasController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Algún id de estación no existe' });
    });

    it('debería retornar 400 si el nombre viola unicidad (P2002)', async () => {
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
      expect(mockJson).toHaveBeenCalledWith({ error: 'Ya existe una ruta con ese nombre' });
    });

    it('debería retornar 500 ante error genérico al crear', async () => {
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
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error al crear ruta' });
    });
  });

  describe('update', () => {
    it('debería actualizar una ruta', async () => {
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

    it('debería retornar 404 si la ruta no existe', async () => {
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

    it('debería actualizar solo el nombre si no hay idEstaciones', async () => {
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

    it('debería borrar estaciones y tramos si idEstaciones es array vacío', async () => {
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

    it('debería retornar 400 si update envía una sola estación', async () => {
      mockReq.params = { id: '7' };
      mockReq.body = { idEstaciones: [1] };

      (prisma.$transaction as jest.Mock).mockImplementationOnce(async (fn: any) => {
        return fn(prisma);
      });

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Si indicás estaciones, deben ser al menos 2'
      });
    });

    it('debería retornar 404 si tras la transacción la ruta no existe', async () => {
      mockReq.params = { id: '8' };
      mockReq.body = { NombreRuta: 'X' };

      (prisma.rutas.update as jest.Mock).mockResolvedValue({});
      (prisma.rutas.findUnique as jest.Mock).mockResolvedValue(null);

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Ruta no encontrada' });
    });

    it('debería retornar 400 si el nombre viola unicidad al actualizar (P2002)', async () => {
      mockReq.params = { id: '9' };
      mockReq.body = { NombreRuta: 'Clash' };

      const err = Object.assign(new Error('dup'), { code: 'P2002' });
      (prisma.$transaction as jest.Mock).mockImplementationOnce(async () => {
        throw err;
      });

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Ya existe una ruta con ese nombre' });
    });

    it('debería retornar 400 si sync falla por estación inválida al actualizar', async () => {
      mockReq.params = { id: '10' };
      mockReq.body = { idEstaciones: [1, 2] };
      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([{ idEstacion: 1, lat: '-34', lon: '-58' }]);

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Algún id de estación no existe' });
    });

    it('debería retornar 500 ante error genérico al actualizar', async () => {
      mockReq.params = { id: '11' };
      mockReq.body = { NombreRuta: 'Z' };
      (prisma.$transaction as jest.Mock).mockImplementationOnce(async () => {
        throw new Error('otro');
      });

      await RutasController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error al actualizar ruta' });
    });
  });

  describe('delete', () => {
    it('debería eliminar una ruta', async () => {
      mockReq.params = { id: '1' };

      (prisma.rutas.delete as jest.Mock).mockResolvedValue({});

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({ 
        message: 'Ruta eliminada correctamente' 
      });
    });

    it('debería retornar 404 si la ruta no existe (P2025)', async () => {
      mockReq.params = { id: '404' };
      const err = Object.assign(new Error('not found'), { code: 'P2025' });
      (prisma.rutas.delete as jest.Mock).mockRejectedValueOnce(err);

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Ruta no encontrada' });
    });

    it('debería retornar 400 si hay FKs asociadas (P2003)', async () => {
      mockReq.params = { id: '1' };
      const err = Object.assign(new Error('fk'), { code: 'P2003' });
      (prisma.rutas.delete as jest.Mock).mockRejectedValueOnce(err);

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'No se puede eliminar: hay trenes u otros registros asociados a esta ruta'
      });
    });

    it('debería retornar 500 ante error genérico al eliminar', async () => {
      mockReq.params = { id: '1' };
      (prisma.rutas.delete as jest.Mock).mockRejectedValueOnce(new Error('db'));

      await RutasController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error al eliminar ruta' });
    });
  });
});
