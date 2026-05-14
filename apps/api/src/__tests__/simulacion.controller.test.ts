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
    it('should reject invalid ms', async () => {
      mockReq.body = { ms: 'x' };
      await SimulacionController.tick(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should reject missing ms', async () => {
      mockReq.body = {};
      await SimulacionController.tick(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    it('should respond 500 when tickManual fails', async () => {
      mockReq.body = { ms: 100 };
      (simulacionService.tickManual as jest.Mock).mockRejectedValue(new Error('x'));

      await SimulacionController.tick(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });

    it('should run manual tick', async () => {
      mockReq.body = { ms: 500 };
      (simulacionService.tickManual as jest.Mock).mockResolvedValue(undefined);

      await SimulacionController.tick(mockReq as any, mockRes as any);

      expect(simulacionService.tickManual).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ message: 'Simulation advanced 500 ms' });
    });
  });

  describe('start', () => {
    it('should start simulation', async () => {
      (simulacionService.iniciar as jest.Mock).mockResolvedValue(undefined);

      await SimulacionController.start(mockReq as any, mockRes as any);

      expect(simulacionService.iniciar).toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalledWith({ message: 'Simulation started' });
    });

    it('should respond 500 when start fails', async () => {
      (simulacionService.iniciar as jest.Mock).mockRejectedValue(new Error('x'));

      await SimulacionController.start(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('stop', () => {
    it('should stop', async () => {
      await SimulacionController.stop(mockReq as any, mockRes as any);

      expect(simulacionService.detener).toHaveBeenCalled();
      expect(mockJson).toHaveBeenCalledWith({ message: 'Simulation stopped' });
    });
  });

  describe('state', () => {
    it('should return service state', async () => {
      (simulacionService.getEstado as jest.Mock).mockReturnValue([{ trenId: 1 }]);

      await SimulacionController.estado(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({
        simulacion: [{ trenId: 1 }]
      });
    });

    it('should respond 500 when getEstado throws', async () => {
      (simulacionService.getEstado as jest.Mock).mockImplementation(() => {
        throw new Error('x');
      });

      await SimulacionController.estado(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });
});
