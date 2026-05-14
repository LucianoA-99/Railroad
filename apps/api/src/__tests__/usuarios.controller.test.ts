import { Request, Response } from 'express';
import { UsuariosController } from '../controllers/usuarios.controller';
import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';

jest.mock('../lib/prisma');
jest.mock('bcryptjs');

describe('UsuariosController', () => {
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
    mockReq = { body: {} };
    jest.clearAllMocks();
  });

  describe('getAll', () => {
    it('should return all active users', async () => {
      const mockUsers = [
        { idUsuarios: 1, nombre: 'Juan', email: 'juan@example.com' },
        { idUsuarios: 2, nombre: 'María', email: 'maria@example.com' }
      ];

      (prisma.usuarios.findMany as jest.Mock).mockResolvedValue(mockUsers);

      await UsuariosController.getAll(mockReq as any, mockRes as any);

      expect(prisma.usuarios.findMany).toHaveBeenCalledWith({
        where: { activo: true },
        include: { roles: true },
        orderBy: { nombre: 'asc' }
      });
      expect(mockJson).toHaveBeenCalledWith(mockUsers);
    });

    it('should handle errors', async () => {
      (prisma.usuarios.findMany as jest.Mock).mockRejectedValue(new Error('DB error'));

      await UsuariosController.getAll(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Could not load users' });
    });
  });

  describe('getById', () => {
    it('should return a user by ID', async () => {
      const mockUser = { idUsuarios: 1, nombre: 'Juan', email: 'juan@example.com' };
      mockReq.params = { id: '1' };

      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue(mockUser);

      await UsuariosController.getById(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(mockUser);
    });

    it('should return 404 when the user does not exist', async () => {
      mockReq.params = { id: '999' };

      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue(null);

      await UsuariosController.getById(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'User not found' });
    });
  });

  describe('create', () => {
    it('should create a user successfully', async () => {
      const mockBody = {
        nombre: 'Juan',
        email: 'juan@example.com',
        password: 'Password1!',
        idRol: 1
      };
      mockReq.body = mockBody;

      const mockRol = { idRoles: 1, NombreRol: 'Admin' };
      const mockCreatedUser = {
        idUsuarios: 1,
        nombre: 'Juan',
        email: 'juan@example.com',
        passwordHash: 'hashedPassword',
        idRol: 1,
        activo: true
      };

      (prisma.roles.findUnique as jest.Mock).mockResolvedValue(mockRol);
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');
      (prisma.usuarios.create as jest.Mock).mockResolvedValue(mockCreatedUser);

      await UsuariosController.create(mockReq as any, mockRes as any);

      expect(prisma.roles.findUnique).toHaveBeenCalledWith({
        where: { idRoles: 1 }
      });
      expect(bcrypt.hash).toHaveBeenCalledWith('Password1!', 10);
      expect(prisma.usuarios.create).toHaveBeenCalledWith({
        data: {
          nombre: 'Juan',
          email: 'juan@example.com',
          passwordHash: 'hashedPassword',
          idRol: 1,
          activo: true
        }
      });
      const cuerpo = mockJson.mock.calls[0]![0] as Record<string, unknown>;
      expect(cuerpo).toMatchObject({
        idUsuarios: 1,
        nombre: 'Juan',
        email: 'juan@example.com',
        idRol: 1,
        activo: true
      });
      expect(cuerpo).not.toHaveProperty('passwordHash');
      expect(mockStatus).toHaveBeenCalledWith(201);
    });

    it('should return 400 when password is not strong enough', async () => {
      mockReq.body = {
        nombre: 'Juan',
        email: 'juan@example.com',
        password: '123',
        idRol: 1
      };

      await UsuariosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'Password does not meet security requirements.' 
      });
    });

    it('should return 400 when role is invalid', async () => {
      mockReq.body = {
        nombre: 'Juan',
        email: 'juan@example.com',
        password: 'Password1!',
        idRol: 999
      };

      (prisma.roles.findUnique as jest.Mock).mockResolvedValue(null);

      await UsuariosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'The provided idRol is not valid.'
      });
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      mockReq.params = { id: '1' };
      mockReq.body = { nombre: 'Juan Actualizado', email: 'juan.updated@example.com' };

      const mockUpdatedUser = {
        idUsuarios: 1,
        nombre: 'Juan Actualizado',
        email: 'juan.updated@example.com'
      };

      (prisma.usuarios.update as jest.Mock).mockResolvedValue(mockUpdatedUser);

      await UsuariosController.update(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(mockUpdatedUser);
    });
  });

  describe('delete', () => {
    it('should deactivate a user (soft delete)', async () => {
      mockReq.params = { id: '1' };

      (prisma.usuarios.update as jest.Mock).mockResolvedValue({});

      await UsuariosController.delete(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({ message: 'User deactivated successfully' });
      expect(prisma.usuarios.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: { activo: false }
        })
      );
    });
  });
});
