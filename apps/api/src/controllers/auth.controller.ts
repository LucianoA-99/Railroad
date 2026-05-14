import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';
import { generarPasswordAleatoria, validarPasswordComplejidad } from '../utils/auth.utils';

export class AuthController {

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const usuario = await prisma.usuarios.findUnique({
        where: { email },
        include: { roles: true }
      });

      if (!usuario || !usuario.activo) {
        return res.status(401).json({ error: 'Invalid credentials or inactive account' });
      }

      const passValida = await bcrypt.compare(password, usuario.passwordHash);
      if (!passValida) return res.status(401).json({ error: 'Invalid credentials' });

      return res.json({
        message: 'Login successful',
        rol: usuario.roles.NombreRol,
        nombre: usuario.nombre
      });

    } catch (error) {
      return res.status(500).json({ error: 'Server error' });
    }
  }

  static async register(req: Request, res: Response) {
    try {
      const { nombre, email, password } = req.body;

      if (!nombre || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      if (!validarPasswordComplejidad(password)) {
        return res.status(400).json({ error: 'Password does not meet security requirements.' });
      }

      const rol = await prisma.roles.findFirst({ where: { NombreRol: 'Observer' } });
      if (!rol) return res.status(500).json({ error: 'System role configuration error' });

      const hash = await bcrypt.hash(password, 10);

      const nuevoUsuario = await prisma.usuarios.create({
        data: {
          nombre,
          email,
          passwordHash: hash,
          idRol: rol.idRoles,
          activo: true
        }
      });

      return res.status(201).json({
        message: 'User registered successfully',
        nombre: nuevoUsuario.nombre
      });

    } catch (error: any) {
      if (error.code === 'P2002') return res.status(400).json({ error: 'Email is already registered' });
      return res.status(500).json({ error: 'Could not process registration' });
    }
  }

  static async forgotPassword(req: Request, res: Response) {
    try {
      const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Invalid email address' });
      }
      const nuevaPassword = generarPasswordAleatoria();
      const nuevoHash = await bcrypt.hash(nuevaPassword, 10);

      await prisma.usuarios.update({
        where: { email },
        data: {
          passwordHash: nuevoHash
        }
      });

      return res.json({
        message: 'Password has been reset successfully.',
        nuevaPassword: nuevaPassword
      });

    } catch (error) {
      return res.status(404).json({ error: 'User not found' });
    }
  }
}
