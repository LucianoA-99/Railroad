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
    it('debería retornar todos los usuarios activos', async () => {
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

    it('debería manejar errores', async () => {
      (prisma.usuarios.findMany as jest.Mock).mockRejectedValue(new Error('DB error'));

      await UsuariosController.getAll(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error al obtener usuarios' });
    });
  });

  describe('getById', () => {
    it('debería retornar un usuario por ID', async () => {
      const mockUser = { idUsuarios: 1, nombre: 'Juan', email: 'juan@example.com' };
      mockReq.params = { id: '1' };

      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue(mockUser);

      await UsuariosController.getById(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith(mockUser);
    });

    it('debería retornar 404 si el usuario no existe', async () => {
      mockReq.params = { id: '999' };

      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue(null);

      await UsuariosController.getById(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Usuario no encontrado' });
    });
  });

  describe('create', () => {
    it('debería crear un usuario exitosamente', async () => {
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

    it('debería retornar 400 si la contraseña no es segura', async () => {
      mockReq.body = {
        nombre: 'Juan',
        email: 'juan@example.com',
        password: '123',
        idRol: 1
      };

      await UsuariosController.create(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'La contraseña no cumple los requisitos de seguridad.' 
      });
    });

    it('debería retornar 400 si el rol no es válido', async () => {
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
        error: 'El idRol proporcionado no es válido.'
      });
    });
  });

  describe('update', () => {
    it('debería actualizar un usuario', async () => {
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
    it('debería desactivar un usuario (soft delete)', async () => {
      mockReq.params = { id: '1' };

      (prisma.usuarios.update as jest.Mock).mockResolvedValue({});

      await UsuariosController.delete(mockReq as any, mockRes as any);

      expect(mockJson).toHaveBeenCalledWith({ message: 'Usuario desactivado correctamente' });
      expect(prisma.usuarios.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: { activo: false }
        })
      );
    });
  });
});
