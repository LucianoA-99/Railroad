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
    it('should respond 500 when Prisma fails', async () => {
      (prisma.tramoruta.findMany as jest.Mock).mockRejectedValue(new Error('db'));
      await EventosController.listTramosCatalogo(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('should list segments with labels', async () => {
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
    it('should serialize events with segments', async () => {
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
              label: 'R · A → B',
              bloqueaPaso: true
            })
          ]
        })
      ]);
    });

    it('should respond 500 when Prisma fails', async () => {
      (prisma.eventos.findMany as jest.Mock).mockRejectedValue(new Error('db'));
      await EventosController.getAll(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('should serialize segment without full tramoruta (label fallback)', async () => {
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
          tramos: [expect.objectContaining({ label: 'Segment id 42 (incomplete reference)' })]
        })
      ]);
    });
  });

  describe('getById', () => {
    it('should return 400 when id is not a number', async () => {
      mockReq.params = { id: 'x' };
      await EventosController.getById(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should return 404 when missing', async () => {
      mockReq.params = { id: '99' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue(null);
      await EventosController.getById(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('should return serialized event when it exists', async () => {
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

    it('should respond 500 when Prisma fails', async () => {
      mockReq.params = { id: '1' };
      (prisma.eventos.findUnique as jest.Mock).mockRejectedValue(new Error('db'));
      await EventosController.getById(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('create', () => {
    it('should validate required type', async () => {
      mockReq.body = { fechainicio: '2025-01-01' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'type is required' });
    });

    it('should require start datetime', async () => {
      mockReq.body = { tipo: 't' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechainicio is required' });
    });

    it('should validate end datetime', async () => {
      mockReq.body = {
        tipo: 't',
        fechainicio: '2025-06-01T00:00:00.000Z',
        fechafin: 'no-es-fecha'
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechafin is not a valid date' });
    });

    it('should reject end before start', async () => {
      mockReq.body = {
        tipo: 't',
        fechainicio: '2025-06-10T00:00:00.000Z',
        fechafin: '2025-06-01T00:00:00.000Z'
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechafin must be after fechainicio' });
    });

    it('should reject non-positive delay factor', async () => {
      mockReq.body = {
        tipo: 't',
        fechainicio: '2025-01-01T00:00:00.000Z',
        factorRetraso: 0
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'factorRetraso must be a positive number' });
    });

    it('should validate start datetime', async () => {
      mockReq.body = { tipo: 't', fechainicio: 'no-fecha' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should reject duplicate segments', async () => {
      mockReq.body = {
        tipo: 'obra',
        fechainicio: '2025-01-01T00:00:00.000Z',
        tramos: [{ idTramo: 1 }, { idTramo: 1 }]
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should reject empty or non-positive segment id with 400 (not 500)', async () => {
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

    it('should reject severity out of range', async () => {
      mockReq.body = {
        tipo: 'obra',
        fechainicio: '2025-01-01T00:00:00.000Z',
        severidad: 300
      };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should create event and refresh graph', async () => {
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

    it('should map INVALID_TRAMO a 400', async () => {
      mockReq.body = {
        tipo: 'x',
        fechainicio: '2025-01-01T00:00:00.000Z',
        tramos: [{ idTramo: 99 }]
      };
      (prisma.tramoruta.count as jest.Mock).mockResolvedValue(0);

      await EventosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should create even if simulation react fails (warn only)', async () => {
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

    it('should respond 500 on generic create error', async () => {
      mockReq.body = { tipo: 't', fechainicio: '2025-01-01T00:00:00.000Z' };
      (prisma.$transaction as jest.Mock).mockRejectedValueOnce(new Error('tx'));

      await EventosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('update', () => {
    it('should reject invalid id', async () => {
      mockReq.params = { id: 'abc' };
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should return 404 when the event does not exist', async () => {
      mockReq.params = { id: '1' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue(null);

      await EventosController.update(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('should validate start datetime on update', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { fechainicio: 'invalid' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: new Date(),
        fechafin: null
      });
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechainicio is not a valid date' });
    });

    it('should validate severity range on update', async () => {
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

    it('should reject duplicate segments en update (DUP_TRAMO)', async () => {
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

    it('should reject end before start after merge', async () => {
      const fi = new Date('2025-01-10T00:00:00.000Z');
      mockReq.params = { id: '1' };
      mockReq.body = { fechafin: '2025-01-01T00:00:00.000Z' };
      (prisma.eventos.findUnique as jest.Mock).mockResolvedValue({
        idEventos: 1,
        fechainicio: fi,
        fechafin: null
      });
      await EventosController.update(mockReq as any, mockRes as any);
      expect(mockJson).toHaveBeenCalledWith({ error: 'fechafin must be after fechainicio' });
    });

    it('should update with valid segments', async () => {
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

    it('should respond 500 when the transaction fails', async () => {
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
    it('should reject invalid id', async () => {
      mockReq.params = { id: 'x' };
      await EventosController.delete(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should delete and refresh', async () => {
      mockReq.params = { id: '1' };
      (prisma.eventos.delete as jest.Mock).mockResolvedValue({});

      await EventosController.delete(mockReq as any, mockRes as any);

      expect(prisma.eventos.delete).toHaveBeenCalledWith({ where: { idEventos: 1 } });
      expect(mockInvalidar).toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalledWith({ message: 'Event deleted successfully' });
    });

    it('should map P2025 a 404', async () => {
      mockReq.params = { id: '9' };
      const err: any = new Error('x');
      err.code = 'P2025';
      (prisma.eventos.delete as jest.Mock).mockRejectedValue(err);

      await EventosController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });

    it('should respond 500 on generic delete error', async () => {
      mockReq.params = { id: '2' };
      (prisma.eventos.delete as jest.Mock).mockRejectedValue(new Error('db'));

      await EventosController.delete(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('create (extra validation)', () => {
    it('rejects type that is only whitespace', async () => {
      mockReq.body = { tipo: '   ', fechainicio: '2025-01-01T00:00:00.000Z' };
      await EventosController.create(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'type is required' });
    });

    it('defaults severity to 1 when omitted', async () => {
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

  describe('update (optional fields)', () => {
    it('clears delay factor with explicit null', async () => {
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

    it('maps INVALID_TRAMO on update to 400', async () => {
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

    it('normalizes empty description to null', async () => {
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

    it('validates end datetime on update merging existing start datetime', async () => {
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

  describe('getAll / getById (serialization)', () => {
    it('getAll tolerates eventotramo when not an array', async () => {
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

    it('getById serializes end datetime as ISO', async () => {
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

  describe('create (more branches)', () => {
    it('treats non-array tramos as empty', async () => {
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

    it('accepts delay factor as numeric string', async () => {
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

    it('accepts severity 255', async () => {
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

    it('rejects non-numeric delay factor string', async () => {
      mockReq.body = {
        tipo: 'x',
        fechainicio: '2025-01-01T00:00:00.000Z',
        factorRetraso: 'no-es-numero'
      };

      await EventosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'factorRetraso must be a positive number'
      });
    });

    it('persists bloqueaPaso false on segment', async () => {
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
