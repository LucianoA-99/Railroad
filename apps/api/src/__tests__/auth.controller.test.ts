import { Request, Response } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';

jest.mock('../lib/prisma');
jest.mock('bcryptjs');

describe('AuthController', () => {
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
    mockReq = {
      body: {}
    };
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('debería iniciar sesión exitosamente', async () => {
      mockReq.body = { email: 'test@example.com', password: 'Password1!' };

      const mockUser = {
        email: 'test@example.com',
        passwordHash: 'hashedPassword',
        activo: true,
        nombre: 'Test User',
        roles: { NombreRol: 'Admin' }
      };

      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      await AuthController.login(mockReq as any, mockRes as any);

      expect(prisma.usuarios.findUnique).toHaveBeenCalledWith({
        where: { email: 'test@example.com' },
        include: { roles: true }
      });
      expect(bcrypt.compare).toHaveBeenCalledWith('Password1!', 'hashedPassword');
      expect(mockJson).toHaveBeenCalledWith({
        message: 'Login exitoso',
        rol: 'Admin',
        nombre: 'Test User'
      });
    });

    it('debería fallar con credenciales inválidas', async () => {
      mockReq.body = { email: 'test@example.com', password: 'WrongPassword' };

      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue(null);

      await AuthController.login(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'Credenciales inválidas o cuenta inactiva' 
      });
    });

    it('debería fallar si la contraseña no coincide', async () => {
      mockReq.body = { email: 'test@example.com', password: 'WrongPassword' };

      const mockUser = {
        email: 'test@example.com',
        passwordHash: 'hashedPassword',
        activo: true
      };

      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await AuthController.login(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Credenciales inválidas' });
    });

    it('debería fallar si la cuenta está inactiva', async () => {
      mockReq.body = { email: 'a@a.com', password: 'Password1!' };
      (prisma.usuarios.findUnique as jest.Mock).mockResolvedValue({
        email: 'a@a.com',
        passwordHash: 'h',
        activo: false,
        roles: { NombreRol: 'Admin' }
      });
      await AuthController.login(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Credenciales inválidas o cuenta inactiva'
      });
    });

    it('debería retornar 500 si la base falla', async () => {
      mockReq.body = { email: 'x@x.com', password: 'Password1!' };
      (prisma.usuarios.findUnique as jest.Mock).mockRejectedValueOnce(new Error('db'));
      await AuthController.login(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Error en el servidor' });
    });
  });

  describe('register', () => {
    it('debería registrar un usuario exitosamente', async () => {
      mockReq.body = {
        nombre: 'New User',
        email: 'new@example.com',
        password: 'Password1!'
      };

      const mockRol = { idRoles: 2, NombreRol: 'Observador' };
      const mockCreatedUser = {
        idUsuarios: 1,
        nombre: 'New User',
        email: 'new@example.com',
        passwordHash: 'hashedPassword',
        idRol: 2,
        activo: true
      };

      (prisma.roles.findFirst as jest.Mock).mockResolvedValue(mockRol);
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');
      (prisma.usuarios.create as jest.Mock).mockResolvedValue(mockCreatedUser);

      await AuthController.register(mockReq as any, mockRes as any);

      expect(prisma.roles.findFirst).toHaveBeenCalledWith({
        where: { NombreRol: 'Observador' }
      });
      expect(bcrypt.hash).toHaveBeenCalledWith('Password1!', 10);
      expect(prisma.usuarios.create).toHaveBeenCalledWith({
        data: {
          nombre: 'New User',
          email: 'new@example.com',
          passwordHash: 'hashedPassword',
          idRol: 2,
          activo: true
        }
      });
      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith({
        message: 'Usuario registrado con éxito',
        nombre: 'New User'
      });
    });

    it('debería fallar si faltan campos requeridos', async () => {
      mockReq.body = { nombre: 'Incomplete' };

      await AuthController.register(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Todos los campos son obligatorios' });
    });

    it('debería fallar si la contraseña no es segura', async () => {
      mockReq.body = {
        nombre: 'User',
        email: 'user@example.com',
        password: 'weak'
      };

      await AuthController.register(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ 
        error: 'La contraseña no cumple los requisitos de seguridad.' 
      });
    });

    it('debería retornar 500 si no existe el rol Observador', async () => {
      mockReq.body = { nombre: 'U', email: 'u@u.com', password: 'Password1!' };
      (prisma.roles.findFirst as jest.Mock).mockResolvedValueOnce(null);
      await AuthController.register(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({
        error: 'Error en la configuración de roles del sistema'
      });
    });

    it('debería retornar 400 si el email ya está registrado', async () => {
      mockReq.body = { nombre: 'U', email: 'dup@dup.com', password: 'Password1!' };
      (prisma.roles.findFirst as jest.Mock).mockResolvedValue({ idRoles: 2, NombreRol: 'Observador' });
      const err = Object.assign(new Error('dup'), { code: 'P2002' });
      (bcrypt.hash as jest.Mock).mockResolvedValue('hash');
      (prisma.usuarios.create as jest.Mock).mockRejectedValueOnce(err);
      await AuthController.register(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'El email ya está registrado' });
    });

    it('debería retornar 500 ante error genérico al registrar', async () => {
      mockReq.body = { nombre: 'U', email: 'u@u.com', password: 'Password1!' };
      (prisma.roles.findFirst as jest.Mock).mockResolvedValue({ idRoles: 2, NombreRol: 'Observador' });
      (bcrypt.hash as jest.Mock).mockResolvedValue('hash');
      (prisma.usuarios.create as jest.Mock).mockRejectedValueOnce(new Error('x'));
      await AuthController.register(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('forgotPassword', () => {
    it('debería rechazar correo vacío', async () => {
      mockReq.body = { email: '   ' };
      await AuthController.forgotPassword(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(prisma.usuarios.update).not.toHaveBeenCalled();
    });

    it('debería rechazar correo con formato inválido', async () => {
      mockReq.body = { email: 'no-es-email' };
      await AuthController.forgotPassword(mockReq as any, mockRes as any);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(prisma.usuarios.update).not.toHaveBeenCalled();
    });

    it('debería restablecer la contraseña', async () => {
      mockReq.body = { email: 'test@example.com' };

      (bcrypt.hash as jest.Mock).mockResolvedValue('newHashedPassword');
      (prisma.usuarios.update as jest.Mock).mockResolvedValue({});

      await AuthController.forgotPassword(mockReq as any, mockRes as any);

      expect(prisma.usuarios.update).toHaveBeenCalledWith({
        where: { email: 'test@example.com' },
        data: { passwordHash: 'newHashedPassword' }
      });
      expect(mockJson).toHaveBeenCalledWith(
        expect.objectContaining({
          message: expect.stringContaining('contraseña')
        })
      );
    });

    it('debería fallar si el email no existe', async () => {
      mockReq.body = { email: 'nonexistent@example.com' };

      (prisma.usuarios.update as jest.Mock).mockRejectedValue(new Error('Not found'));

      await AuthController.forgotPassword(mockReq as any, mockRes as any);

      expect(mockStatus).toHaveBeenCalledWith(404);
    });
  });
});
