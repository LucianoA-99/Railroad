import { Request, Response } from 'express';
import { EventosController } from '../controllers/eventos.controller';
import { prisma } from '../lib/prisma';
import { invalidarCachesEstaciones } from '../services/pathfinding';
import { simulacionService } from '../services/simuladorTick.instance';

jest.mock('../lib/prisma');
jest.mock('../services/pathfinding');
jest.mock('../services/simuladorTick.instance');

const mockInvalidar = invalidarCachesEstaciones as jest.MockedFunction<typeof invalidarCachesEstaciones>;

describe('EventosController', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn().mockImplementation(() => mockRes);
    mockRes = { json: mockJson, status: mockStatus };
    mockReq = { body: {}, params: {} };
    jest.clearAllMocks();
    mockInvalidar.mockImplementation(() => {});
    (simulacionService.reaccionarABloqueosTrasCambioEventos as jest.Mock).mockResolvedValue(undefined);
  });

  describe('listTramosCatalogo', () => {
    it('debería responder 500 si falla prisma', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockRejectedValue(new Error('db'));
      await EventosController.listTramosCatalogo(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('debería listar tramos con etiquetas', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([
        {
          idTramoRuta: 1,
          idRuta: 1,
          ordenTramo: 1,
          distancia_km: 5,
          rutas: { NombreRuta: 'L1' },
          EstacionInicio: { NombreEstacion: 'A' },
          EstacionFin: { NombreEstacion: 'B' }
        }
      ]);

      await EventosController.listTramosCatalogo(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith([
        expect.objectContaining({
          idTramoRuta: 1,
          NombreRuta: 'L1',
          origen: 'A',
          destino: 'B',
          distancia_km: 5
        })
      ]);
    });
  });

  describe('getAll', () => {
    it('debería serializar eventos con tramos', async () => {
      const fi = new Date('2025-06-01T10:00:00.000Z');
      (prisma.eventos.findMany as jest.Mock).mockResolvedValue([
        {
          idEventos: 1,
          tipo: 'obra',
          descripcion: 'x',
          fechainicio: fi,
          fechafin: null,
          severidad: 2,
          factorRetraso: 1.2,
          eventotramo: [
            {
              idEventoTramo: 1,
              idTramo: 10,
              bloqueaPaso: true,
              tramoruta: {
                idTramoRuta: 10,
                ordenTramo: 1,
                rutas: { NombreRuta: 'R' },
                EstacionInicio: { NombreEstacion: 'A' },
                EstacionFin: { NombreEstacion: 'B' }
              }
            }
          ]
        }
      ]);

      await EventosController.getAll(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith([
        expect.objectContaining({
          tipo: 'obra',
          severidad: 2,
          factorRetraso: 1.2,
          tramos: [
            expect.objectContaining({
              etiqueta: 'R · A → B',
              bloqueaPaso: true
            })
          ]
        })
      ]);
    });

    it('debería responder 500 si falla prisma', async () => {
      (prisma.eventos.findMany as jest.Mock).mockRejectedValue(new Error('db'));
      await EventosController.getAll(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('debería serializar tramo sin tramoruta completo (etiqueta fallback)', async () => {
      const fi = new Date('2025-01-01T00:00:00.000Z');
      (prisma.eventos.findMany as jest.Mock).mockResolvedValue([
        {
          idEventos: 1,
          tipo: 'x',
          descripcion: null,
          fechainicio: fi,
          fechafin: null,
          severidad: 1,
          factorRetraso: null,
          eventotramo: [
            {
              idEventoTramo: 1,
              idTramo: 42,
              bloqueaPaso: false,
              tramoruta: null
            }
          ]
        }
      ]);
      await EventosController.getAll(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith([
        expect.objectContaining({
          tramos: [expect.objectContaining({ etiqueta: 'Tramo id 42 (referencia incompleta)' })]
        })
      ]);
    });
  });

  describe('getById', () => {
    it('debería retornar 400 si id no es número', async () => {
      mockReq.params = { id: 'x' };
      await EventosController.getById(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería retornar 404 si no existe', async () => {
      mockReq.params = { id: '99' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue(null);
      await EventosController.getById(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('debería retornar evento serializado si existe', async () => {
      const fi = new Date('2025-03-01T12:00:00.000Z');
      mockReq.params = { id: '5' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 5,
        tipo: 'clima',
        descripcion: 'lluvia',
        fechainicio: fi,
        fechafin: null,
        severidad: 3,
        factorRetraso: null,
        eventotramo: []
      });
      await EventosController.getById(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          tipo: 'clima',
          fechainicio: fi.toISOString(),
          tramos: []
        })
      );
    });

    it('debería responder 500 si falla prisma', async () => {
      mockReq.params = { id: '1' };
      (prisma.eventos.findUnique as jest.Mock).mockRejectedValue(new Error('db'));
      await EventosController.getById(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('create', () => {
    it('debería validar tipo obligatorio', async () => {
      mockReq.body = { fechainicio: '2025-01-01' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'El tipo es obligatorio' });
    });

    it('debería exigir fechainicio', async () => {
      mockReq.body = { tipo: 't' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechainicio es obligatorio' });
    });

    it('debería validar fechafin', async () => {
      mockReq.body = {
        tipo: 't',
        fechainicio: '2025-06-01T00:00:00.000Z',
        fechafin: 'no-es-fecha'
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechafin no es una fecha válida' });
    });

    it('debería rechazar fechafin anterior a fechainicio', async () => {
      mockReq.body = {
        tipo: 't',
        fechainicio: '2025-06-10T00:00:00.000Z',
        fechafin: '2025-06-01T00:00:00.000Z'
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechafin debe ser posterior a fechainicio' });
    });

    it('debería rechazar factorRetraso no positivo', async () => {
      mockReq.body = {
        tipo: 't',
        fechainicio: '2025-01-01T00:00:00.000Z',
        factorRetraso: 0
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'factorRetraso debe ser un número positivo' });
    });

    it('debería validar fechainicio', async () => {
      mockReq.body = { tipo: 't', fechainicio: 'no-fecha' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería rechazar tramos duplicados', async () => {
      mockReq.body = {
        tipo: 'obra',
        fechainicio: '2025-01-01T00:00:00.000Z',
        tramos: [{ idTramo: 1 }, { idTramo: 1 }]
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería rechazar idTramo vacío o no positivo con 400 (no 500)', async () => {
      mockReq.body = {
        tipo: 'obra',
        fechainicio: '2025-01-01T00:00:00.000Z',
        tramos: [{ idTramo: '' as unknown as number }]
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({ error: expect.stringContaining('idTramo') })
      );
    });

    it('debería rechazar severidad fuera de rango', async () => {
      mockReq.body = {
        tipo: 'obra',
        fechainicio: '2025-01-01T00:00:00.000Z',
        severidad: 300
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería crear evento y refrescar grafo', async () => {
      const fi = new Date('2025-01-01T00:00:00.000Z');
      mockReq.body = {
        tipo: ' obra ',
        fechainicio: fi.toISOString(),
        severidad: 2,
        tramos: [{ idTramo: 5, bloqueaPaso: true }]
      };

      (prisma.tramoruta.count as jest.Mock).mockResolvedValue(1);
      (prisma.eventos.create as jest.Mock).mockResolvedValue({ idEventos: 7 });
      const creado = {
        idEventos: 7,
        tipo: 'obra',
        descripcion: null,
        fechainicio: fi,
        fechafin: null,
        severidad: 2,
        factorRetraso: null,
        eventotramo: []
      };
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue(creado);

      await EventosController.create(mockReq as any, mockRes as any);

      expect(prisma.tramoruta.count).toHaveBeenCalled();
      expect(mockInvalidar).toHaveBeenCalled();
      expect(simulacionService.reaccionarABloqueosTrasCambioEventos).toHaveBeenCalled();
      expect(mockStatus).toHaveBeenCalledWith(201);
    });

    it('debería mapear INVALID_TRAMO a 400', async () => {
      mockReq.body = {
        tipo: 'x',
        fechainicio: '2025-01-01T00:00:00.000Z',
        tramos: [{ idTramo: 99 }]
      };
      (prisma.tramoruta.count as jest.Mock).mockResolvedValue(0);

      await EventosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería crear aunque falle reaccionar simulación (solo warn)', async () => {
      const fi = new Date('2025-01-01T00:00:00.000Z');
      mockReq.body = { tipo: 't', fechainicio: fi.toISOString() };
      (simulacionService.reaccionarABloqueosTrasCambioEventos as jest.Mock).mockRejectedValueOnce(
        new Error('sim')
      );
      (prisma.eventos.create as jest.Mock).mockResolvedValue({ idEventos: 1 });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 1,
        tipo: 't',
        descripcion: null,
        fechainicio: fi,
        fechafin: null,
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(201);
    });

    it('debería responder 500 en error genérico al crear', async () => {
      mockReq.body = { tipo: 't', fechainicio: '2025-01-01T00:00:00.000Z' };
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('tx'));

      await EventosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('update', () => {
    it('debería rechazar id inválido', async () => {
      mockReq.params = { id: 'abc' };
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería retornar 404 si el evento no existe', async () => {
      mockReq.params = { id: '1' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue(null);

      await EventosController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('debería validar fechainicio en update', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { fechainicio: 'invalid' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date(),
        fechafin: null
      });
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechainicio no es una fecha válida' });
    });

    it('debería validar rango de severidad en update', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { severidad: 0 };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date(),
        fechafin: null
      });
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería rechazar tramos duplicados en update (DUP_TRAMO)', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { tramos: [{ idTramo: 1 }, { idTramo: 1 }] };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date(),
        fechafin: null
      });
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería rechazar fechafin anterior a inicio tras merge', async () => {
      const fi = new Date('2025-01-10T00:00:00.000Z');
      mockReq.params = { id: '1' };
      mockReq.body = { fechafin: '2025-01-01T00:00:00.000Z' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: fi,
        fechafin: null
      });
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechafin debe ser posterior a fechainicio' });
    });

    it('debería actualizar con tramos válidos', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { tipo: 'nuevo', tramos: [{ idTramo: 2 }] };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date(),
        fechafin: null
      });
      (prisma.tramoruta.count as jest.Mock).mockResolvedValue(1);
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 1,
        tipo: 'nuevo',
        descripcion: null,
        fechainicio: new Date(),
        fechafin: null,
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.update(mockReq as any, mockRes as any);

      expect(mockInvalidar).toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalled();
    });

    it('debería responder 500 si la transacción falla', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { tipo: 'z' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date(),
        fechafin: null
      });
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('fail'));

      await EventosController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('delete', () => {
    it('debería rechazar id inválido', async () => {
      mockReq.params = { id: 'x' };
      await EventosController.delete(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería eliminar y refrescar', async () => {
      mockReq.params = { id: '1' };
      (prisma.eventos.delete as jest.Mock).mockResolvedValue({});

      await EventosController.delete(mockReq as any, mockRes as any);

      expect(prisma.eventos.delete).toHaveBeenCalledWith({ where: { idEventos: 1 } });
      expect(mockInvalidar).toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalledWith({ message: 'Evento eliminado correctamente' });
    });

    it('debería mapear P2025 a 404', async () => {
      mockReq.params = { id: '9' };
      const err: any = new Error('x');
      err.code = 'P2025';
      (prisma.eventos.delete as jest.Mock).mockRejectedValue(err);

      await EventosController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('debería responder 500 en error genérico al borrar', async () => {
      mockReq.params = { id: '2' };
      (prisma.eventos.delete as jest.Mock).mockRejectedValue(new Error('db'));

      await EventosController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('create (validaciones extra)', () => {
    it('rechaza tipo solo espacios', async () => {
      mockReq.body = { tipo: '   ', fechainicio: '2025-01-01T00:00:00.000Z' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'El tipo es obligatorio' });
    });

    it('usa severidad 1 por defecto si no viene', async () => {
      const fi = new Date('2025-02-01T00:00:00.000Z');
      mockReq.body = { tipo: 'x', fechainicio: fi.toISOString() };
      (prisma.eventos.create as jest.Mock).mockResolvedValue({ idEventos: 3 });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 3,
        tipo: 'x',
        descripcion: null,
        fechainicio: fi,
        fechafin: null,
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.create(mockReq as any, mockRes as any);

      expect(prisma.eventos.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ severidad: 1 })
        })
      );
    });
  });

  describe('update (campos opcionales)', () => {
    it('limpia factorRetraso con null explícito', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { factorRetraso: null };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date('2025-01-01'),
        fechafin: null
      });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 1,
        tipo: 'x',
        descripcion: null,
        fechainicio: new Date('2025-01-01'),
        fechafin: null,
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.update(mockReq as any, mockRes as any);

      expect(prisma.eventos.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ factorRetraso: null })
        })
      );
    });

    it('mapea INVALID_TRAMO en update a 400', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { tramos: [{ idTramo: 9 }] };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date(),
        fechafin: null
      });
      (prisma.tramoruta.count as jest.Mock).mockResolvedValue(0);

      await EventosController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('normaliza descripción vacía a null', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { descripcion: '' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date('2025-01-01'),
        fechafin: null
      });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 1,
        tipo: 'x',
        descripcion: null,
        fechainicio: new Date('2025-01-01'),
        fechafin: null,
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.update(mockReq as any, mockRes as any);

      expect(prisma.eventos.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ descripcion: null })
        })
      );
    });

    it('valida fechafin en update con merge de fechainicio existente', async () => {
      const fi = new Date('2025-06-01T00:00:00.000Z');
      mockReq.params = { id: '1' };
      mockReq.body = { fechafin: '2025-06-15T00:00:00.000Z' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: fi,
        fechafin: null
      });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 1,
        tipo: 'x',
        descripcion: null,
        fechainicio: fi,
        fechafin: new Date('2025-06-15T00:00:00.000Z'),
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.update(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          fechafin: '2025-06-15T00:00:00.000Z'
        })
      );
    });
  });

  describe('getAll / getById (serialización)', () => {
    it('getAll tolera eventotramo no array', async () => {
      const fi = new Date('2025-01-01T00:00:00.000Z');
      (prisma.eventos.findMany as jest.Mock).mockResolvedValue([
        {
          idEventos: 1,
          tipo: 't',
          descripcion: null,
          fechainicio: fi,
          fechafin: null,
          severidad: 1,
          factorRetraso: null,
          eventotramo: null as unknown as never
        }
      ]);

      await EventosController.getAll(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith([
        expect.objectContaining({ tramos: [] })
      ]);
    });

    it('getById serializa fechafin con ISO', async () => {
      const fi = new Date('2025-01-01T00:00:00.000Z');
      const ff = new Date('2025-12-31T00:00:00.000Z');
      mockReq.params = { id: '1' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        tipo: 't',
        descripcion: 'd',
        fechainicio: fi,
        fechafin: ff,
        severidad: 2,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.getById(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          fechafin: ff.toISOString()
        })
      );
    });
  });

  describe('create (más ramas)', () => {
    it('tramos no array se trata como vacío', async () => {
      const fi = new Date('2025-03-01T00:00:00.000Z');
      mockReq.body = { tipo: 'x', fechainicio: fi.toISOString(), tramos: null as unknown as undefined };
      (prisma.eventos.create as jest.Mock).mockResolvedValue({ idEventos: 4 });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 4,
        tipo: 'x',
        descripcion: null,
        fechainicio: fi,
        fechafin: null,
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.create(mockReq as any, mockRes as any);

      expect(prisma.tramoruta.count).not.toHaveBeenCalled();
      expect(mockStatus).toHaveBeenCalledWith(201);
    });

    it('acepta factorRetraso como string numérica', async () => {
      const fi = new Date('2025-03-01T00:00:00.000Z');
      mockReq.body = { tipo: 'x', fechainicio: fi.toISOString(), factorRetraso: '1.5' };
      (prisma.eventos.create as jest.Mock).mockResolvedValue({ idEventos: 5 });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 5,
        tipo: 'x',
        descripcion: null,
        fechainicio: fi,
        fechafin: null,
        severidad: 1,
        factorRetraso: 1.5,
        eventotramo: []
      });

      await EventosController.create(mockReq as any, mockRes as any);

      expect(prisma.eventos.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ factorRetraso: 1.5 })
        })
      );
    });

    it('acepta severidad 255', async () => {
      const fi = new Date('2025-03-01T00:00:00.000Z');
      mockReq.body = { tipo: 'x', fechainicio: fi.toISOString(), severidad: 255 };
      (prisma.eventos.create as jest.Mock).mockResolvedValue({ idEventos: 6 });
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 6,
        tipo: 'x',
        descripcion: null,
        fechainicio: fi,
        fechafin: null,
        severidad: 255,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.create(mockReq as any, mockRes as any);

      expect(prisma.eventos.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ severidad: 255 })
        })
      );
    });

    it('rechaza factorRetraso string no numérico', async () => {
      mockReq.body = {
        tipo: 'x',
        fechainicio: '2025-01-01T00:00:00.000Z',
        factorRetraso: 'no-es-numero'
      };

      await EventosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'factorRetraso debe ser un número positivo'
      });
    });

    it('persiste bloqueaPaso false en tramo', async () => {
      const fi = new Date('2025-03-01T00:00:00.000Z');
      mockReq.body = {
        tipo: 'x',
        fechainicio: fi.toISOString(),
        tramos: [{ idTramo: 1, bloqueaPaso: false }]
      };
      (prisma.tramoruta.count as jest.Mock).mockResolvedValue(1);
      (prisma.eventos.create as jest.Mock).mockResolvedValue({ idEventos: 7 });
      (prisma.eventotramo.deleteMany as jest.Mock).mockResolvedValue({ count: 0 });
      (prisma.eventotramo.create as jest.Mock).mockResolvedValue({});
      (prisma.eventos.findUniqueOrThrow as jest.Mock).mockResolvedValue({
        idEventos: 7,
        tipo: 'x',
        descripcion: null,
        fechainicio: fi,
        fechafin: null,
        severidad: 1,
        factorRetraso: null,
        eventotramo: []
      });

      await EventosController.create(mockReq as any, mockRes as any);

      expect(prisma.eventotramo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ bloqueaPaso: false })
        })
      );
    });
  });
});
