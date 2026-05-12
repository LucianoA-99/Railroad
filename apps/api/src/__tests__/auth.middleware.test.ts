import { Request, Response, NextFunction } from 'express';
import { checkRol, ROLES } from '../services/auth.middleware';

describe('auth.middleware', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: jest.Mock;
  let mockStatus: jest.Mock;
  let mockJson: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn().mockImplementation(() => mockRes);
    mockNext = jest.fn();
    mockRes = {
      status: mockStatus,
      json: mockJson
    };
    mockReq = {
      headers: {}
    };
    jest.clearAllMocks();
  });

  describe('checkRol', () => {
    it('debería permitir acceso con rol Admin', () => {
      const middleware = checkRol([ROLES.ADMIN]);
      
      mockReq.headers = { 'x-user-role': 'Admin' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
      expect(mockStatus).not.toHaveBeenCalled();
    });

    it('debería permitir acceso con rol Observador', () => {
      const middleware = checkRol([ROLES.OBSERVADOR]);
      
      mockReq.headers = { 'x-user-role': 'Observador' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
    });

    it('debería denegar acceso con rol no autorizado', () => {
      const middleware = checkRol([ROLES.ADMIN]);
      
      mockReq.headers = { 'x-user-role': 'Observador' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockStatus).toHaveBeenCalledWith(403);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Acceso denegado',
        mensaje: 'No tienes permisos suficientes para realizar esta acción'
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('debería denegar acceso sin header de rol', () => {
      const middleware = checkRol([ROLES.ADMIN]);
      
      mockReq.headers = {};
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockStatus).toHaveBeenCalledWith(403);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Acceso denegado',
        mensaje: 'No tienes permisos suficientes para realizar esta acción'
      });
    });

    it('debería permitir múltiples roles', () => {
      const middleware = checkRol([ROLES.ADMIN, ROLES.OBSERVADOR]);
      
      mockReq.headers = { 'x-user-role': 'Observador' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
    });

    it('debería funcionar con diferentes combinaciones de roles', () => {
      const adminMiddleware = checkRol(['Admin']);
      const observerMiddleware = checkRol(['Observador']);
      
      mockReq.headers = { 'x-user-role': 'Admin' };
      adminMiddleware(mockReq as any, mockRes as any, mockNext);
      expect(mockNext).toHaveBeenCalled();
      
      mockNext.mockClear();
      mockReq.headers = { 'x-user-role': 'Observador' };
      observerMiddleware(mockReq as any, mockRes as any, mockNext);
      expect(mockNext).toHaveBeenCalled();
    });
  });

  describe('ROLES enum', () => {
    it('debería tener los roles definidos', () => {
      expect(ROLES.ADMIN).toBe('Admin');
      expect(ROLES.OBSERVADOR).toBe('Observador');
    });
  });
});
