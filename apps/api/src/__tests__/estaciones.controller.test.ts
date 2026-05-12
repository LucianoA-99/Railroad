import { Request, Response } from 'express';
import { EstacionesController } from '../controllers/estaciones.controller';
import { prisma } from '../lib/prisma';
import { simulacionService } from '../services/simuladorTick.instance';
import { invalidarCachesEstaciones } from '../services/pathfinding';

jest.mock('../lib/prisma');
jest.mock('../services/simuladorTick.instance');
jest.mock('../services/pathfinding', () => ({
  invalidarCachesEstaciones: jest.fn()
}));

describe('EstacionesController', () => {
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
      (prisma.estaciones.findMany as jest.Mock).mockRejectedValueOnce(new Error('db'));
      await EstacionesController.getAll(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error al obtener estaciones' });
    });

    it('debería retornar todas las estaciones ordenadas', async () => {
      const mockEstaciones = [
        { idEstacion: 1, NombreEstacion: 'Estación A', lat: '-34.6', lon: '-58.4', Accesible: true },
        { idEstacion: 2, NombreEstacion: 'Estación B', lat: '-34.7', lon: '-58.5', Accesible: false }
      ];

      (prisma.estaciones.findMany as jest.Mock).mockResolvedValue(mockEstaciones);

      await EstacionesController.getAll(mockReq as any, mockRes as any);

      expect(prisma.estaciones.findMany).toHaveBeenCalledWith({
        orderBy: { NombreEstacion: 'asc' }
      });
      expect(mockJson).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ idEstacion: 1 }),
          expect.objectContaining({ idEstacion: 2 })
        ])
      );
    });
  });

  describe('getById', () => {
    it('debería retornar una estación por ID', async () => {
      const mockEstacion = {
        idEstacion: 1,
        NombreEstacion: 'Estación Central',
        lat: '-34.6037',
        lon: '-58.3816',
        Accesible: true
      };

      mockReq.params = { id: '1' };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue(mockEstacion);

      await EstacionesController.getById(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        idEstacion: 1,
        NombreEstacion: 'Estación Central',
        lat: -34.6037,
        lon: -58.3816,
        Accesible: true
      });
    });

    it('debería retornar 404 si la estación no existe', async () => {
      mockReq.params = { id: '999' };
      (prisma.estaciones.findUnique as jest.Mock).mockResolvedValue(null);

      await EstacionesController.getById(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Estación no encontrada' });
    });

    it('debería retornar 500 si la base falla', async () => {
      mockReq.params = { id: '1' };
      (prisma.estaciones.findUnique as jest.Mock).mockRejectedValueOnce(new Error('db'));
      await EstacionesController.getById(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('create', () => {
    it('debería crear una estación exitosamente', async () => {
      mockReq.body = {
        NombreEstacion: 'Nueva Estación',
        lat: -34.6037,
        lon: -58.3816,
        Accesible: true
      };

      const mockCreated = {
        idEstacion: 1,
        NombreEstacion: 'Nueva Estación',
        lat: -34.6037,
        lon: -58.3816,
        Accesible: true
      };

      (prisma.estaciones.create as jest.Mock).mockResolvedValue(mockCreated);

      await EstacionesController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(expect.objectContaining({
        idEstacion: 1,
        NombreEstacion: 'Nueva Estación'
      }));
    });

    it('debería fallar si faltan campos requeridos', async () => {
      mockReq.body = { NombreEstacion: 'Sin coordenadas' };

      await EstacionesController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'NombreEstacion, lat y lon son obligatorios' 
      });
    });

    it('debería fallar si falta solo lat', async () => {
      mockReq.body = { NombreEstacion: 'X', lon: -58 };
      await EstacionesController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería fallar si falta solo lon', async () => {
      mockReq.body = { NombreEstacion: 'X', lat: -34 };
      await EstacionesController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería retornar 400 si el nombre viola unicidad', async () => {
      mockReq.body = { NombreEstacion: 'Dup', lat: -34, lon: -58, Accesible: true };
      const err = Object.assign(new Error('dup'), { code: 'P2002' });
      (prisma.estaciones.create as jest.Mock).mockRejectedValueOnce(err);
      await EstacionesController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Ya existe una estación con ese nombre' });
    });

    it('debería retornar 500 ante error genérico al crear', async () => {
      mockReq.body = { NombreEstacion: 'X', lat: -34, lon: -58, Accesible: true };
      (prisma.estaciones.create as jest.Mock).mockRejectedValueOnce(new Error('x'));
      await EstacionesController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('debería crear aunque refrescar falle y registrar warn', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation();
      (simulacionService.recargarCacheEstaciones as jest.Mock).mockRejectedValueOnce(new Error('cache'));
      mockReq.body = { NombreEstacion: '  Ok  ', lat: -34, lon: -58, Accesible: false };
      (prisma.estaciones.create as jest.Mock).mockResolvedValue({
        idEstacion: 3,
        NombreEstacion: 'Ok',
        lat: -34,
        lon: -58,
        Accesible: false
      });

      await EstacionesController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(warn).toHaveBeenCalled();
      expect(invalidarCachesEstaciones).not.toHaveBeenCalled();
      warn.mockRestore();
      (simulacionService.recargarCacheEstaciones as jest.Mock).mockResolvedValue(undefined);
    });
  });

  describe('update', () => {
    it('debería actualizar una estación', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { 
        NombreEstacion: 'Estación Actualizada',
        lat: -34.61,
        lon: -58.39,
        Accesible: false
      };

      const mockUpdated = {
        idEstacion: 1,
        NombreEstacion: 'Estación Actualizada',
        lat: -34.61,
        lon: -58.39,
        Accesible: false
      };

      (prisma.estaciones.update as jest.Mock).mockResolvedValue(mockUpdated);

      await EstacionesController.update(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(mockUpdated);
    });

    it('debería validar coordenadas inválidas', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { lat: 'invalido' };

      await EstacionesController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'lat debe ser un número válido' });
    });

    it('debería validar lon no finita', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { lon: Number.NaN };
      await EstacionesController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'lon debe ser un número válido' });
    });

    it('debería retornar 400 si no hay campos para actualizar', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = {};
      await EstacionesController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'No hay campos para actualizar' });
    });

    it('debería retornar 404 si update no encuentra registro', async () => {
      mockReq.params = { id: '99' };
      mockReq.body = { NombreEstacion: 'Z' };
      const err = Object.assign(new Error('nf'), { code: 'P2025' });
      (prisma.estaciones.update as jest.Mock).mockRejectedValueOnce(err);
      await EstacionesController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('debería retornar 400 si el nombre viola unicidad al actualizar', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { NombreEstacion: 'Clash' };
      const err = Object.assign(new Error('dup'), { code: 'P2002' });
      (prisma.estaciones.update as jest.Mock).mockRejectedValueOnce(err);
      await EstacionesController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería retornar 500 ante error genérico al actualizar', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { NombreEstacion: 'Z' };
      (prisma.estaciones.update as jest.Mock).mockRejectedValueOnce(new Error('x'));
      await EstacionesController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('debería actualizar aunque refrescar falle', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation();
      (simulacionService.recargarCacheEstaciones as jest.Mock).mockRejectedValueOnce(new Error('x'));
      mockReq.params = { id: '1' };
      mockReq.body = { NombreEstacion: 'Solo' };
      (prisma.estaciones.update as jest.Mock).mockResolvedValue({
        idEstacion: 1,
        NombreEstacion: 'Solo',
        lat: -34,
        lon: -58,
        Accesible: true
      });
      await EstacionesController.update(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ NombreEstacion: 'Solo', lat: -34, lon: -58 })
      );
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
      (simulacionService.recargarCacheEstaciones as jest.Mock).mockResolvedValue(undefined);
    });
  });

  describe('delete', () => {
    it('debería eliminar una estación', async () => {
      mockReq.params = { id: '1' };

      (prisma.estaciones.delete as jest.Mock).mockResolvedValue({});

      await EstacionesController.delete(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({ 
        message: 'Estación eliminada correctamente' 
      });
    });

    it('debería retornar 404 si la estación no existe', async () => {
      mockReq.params = { id: '999' };

      const error = new Error('Not found');
      (error as any).code = 'P2025';
      (prisma.estaciones.delete as jest.Mock).mockRejectedValueOnce(error);

      await EstacionesController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('debería retornar 400 si hay referencias (P2003)', async () => {
      mockReq.params = { id: '1' };
      const err = Object.assign(new Error('fk'), { code: 'P2003' });
      (prisma.estaciones.delete as jest.Mock).mockRejectedValueOnce(err);
      await EstacionesController.delete(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('referenciada')
        })
      );
    });

    it('debería retornar 500 ante error genérico al eliminar', async () => {
      mockReq.params = { id: '1' };
      (prisma.estaciones.delete as jest.Mock).mockRejectedValueOnce(new Error('x'));
      await EstacionesController.delete(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('debería eliminar aunque refrescar falle', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation();
      (simulacionService.recargarCacheEstaciones as jest.Mock).mockRejectedValueOnce(new Error('x'));
      mockReq.params = { id: '1' };
      (prisma.estaciones.delete as jest.Mock).mockResolvedValue({});
      await EstacionesController.delete(mockReq as any, mockRes as any);
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
      (simulacionService.recargarCacheEstaciones as jest.Mock).mockResolvedValue(undefined);
    });
  });
});
