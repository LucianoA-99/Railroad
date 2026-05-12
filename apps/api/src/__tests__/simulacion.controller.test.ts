import { Request, Response } from 'express';
import { SimulacionController } from '../controllers/simulacion.controller';
import { simulacionService } from '../services/simulacion.instance';

jest.mock('../services/simulacion.instance');

describe('SimulacionController', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn().mockImplementation(() => mockRes);
    mockRes = { json: mockJson, status: mockStatus };
    mockReq = { body: {} };
    jest.clearAllMocks();
  });

  describe('tick', () => {
    it('debería rechazar ms inválido', async () => {
      mockReq.body = { ms: 'x' };
      await SimulacionController.tick(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería rechazar ms ausente', async () => {
      mockReq.body = {};
      await SimulacionController.tick(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('debería responder 500 si tickManual falla', async () => {
      mockReq.body = { ms: 100 };
      (simulacionService.tickManual as jest.Mock).mockRejectedValue(new Error('x'));

      await SimulacionController.tick(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('debería ejecutar tick manual', async () => {
      mockReq.body = { ms: 500 };
      (simulacionService.tickManual as jest.Mock).mockResolvedValue(undefined);

      await SimulacionController.tick(mockReq as any, mockRes as any);

      expect(simulacionService.tickManual).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ message: 'Simulación avanzó 500 ms' });
    });
  });

  describe('start', () => {
    it('debería iniciar simulación', async () => {
      (simulacionService.iniciar as jest.Mock).mockResolvedValue(undefined);

      await SimulacionController.start(mockReq as any, mockRes as any);

      expect(simulacionService.iniciar).toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalledWith({ message: 'Simulación iniciada' });
    });

    it('debería responder 500 si iniciar falla', async () => {
      (simulacionService.iniciar as jest.Mock).mockRejectedValue(new Error('x'));

      await SimulacionController.start(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('stop', () => {
    it('debería detener', async () => {
      await SimulacionController.stop(mockReq as any, mockRes as any);

      expect(simulacionService.detener).toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalledWith({ message: 'Simulación detenida' });
    });
  });

  describe('estado', () => {
    it('debería devolver estado del servicio', async () => {
      (simulacionService.getEstado as jest.Mock).mockReturnValue([{ trenId: 1 }]);

      await SimulacionController.estado(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        simulacion: [{ trenId: 1 }]
      });
    });

    it('debería responder 500 si getEstado lanza', async () => {
      (simulacionService.getEstado as jest.Mock).mockImplementation(() => {
        throw new Error('x');
      });

      await SimulacionController.estado(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });
});
