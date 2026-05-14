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
    it('should allow access with Admin role', () => {
      const middleware = checkRol([ROLES.ADMIN]);
      
      mockReq.headers = { 'x-user-role': 'Admin' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
      expect(mockStatus).not.toHaveBeenCalled();
    });

    it('should allow access with Observer role', () => {
      const middleware = checkRol([ROLES.OBSERVADOR]);
      
      mockReq.headers = { 'x-user-role': 'Observer' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
    });

    it('should deny access with unauthorized role', () => {
      const middleware = checkRol([ROLES.ADMIN]);
      
      mockReq.headers = { 'x-user-role': 'Observer' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockStatus).toHaveBeenCalledWith(403);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Access denied',
        message: 'You do not have permission to perform this action',
        mensaje: 'You do not have permission to perform this action'
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should deny access without role header', () => {
      const middleware = checkRol([ROLES.ADMIN]);
      
      mockReq.headers = {};
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockStatus).toHaveBeenCalledWith(403);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Access denied',
        message: 'You do not have permission to perform this action',
        mensaje: 'You do not have permission to perform this action'
      });
    });

    it('should allow multiple roles', () => {
      const middleware = checkRol([ROLES.ADMIN, ROLES.OBSERVADOR]);
      
      mockReq.headers = { 'x-user-role': 'Observer' };
      
      middleware(mockReq as any, mockRes as any, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
    });

    it('should work with different role combinations', () => {
      const adminMiddleware = checkRol(['Admin']);
      const observerMiddleware = checkRol(['Observer']);
      
      mockReq.headers = { 'x-user-role': 'Admin' };
      adminMiddleware(mockReq as any, mockRes as any, mockNext);
      expect(mockNext).toHaveBeenCalled();
      
      mockNext.mockClear();
      mockReq.headers = { 'x-user-role': 'Observer' };
      observerMiddleware(mockReq as any, mockRes as any, mockNext);
      expect(mockNext).toHaveBeenCalled();
    });
  });

  describe('ROLES enum', () => {
    it('should have roles defined', () => {
      expect(ROLES.ADMIN).toBe('Admin');
      expect(ROLES.OBSERVADOR).toBe('Observer');
    });
  });
});
