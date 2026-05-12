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
        return res.status(401).json({ error: 'Credenciales inválidas o cuenta inactiva' });
      }

      const passValida = await bcrypt.compare(password, usuario.passwordHash);
      if (!passValida) return res.status(401).json({ error: 'Credenciales inválidas' });

      return res.json({ 
        message: 'Login exitoso', 
        rol: usuario.roles.NombreRol,
        nombre: usuario.nombre 
      });

    } catch (error) {
      return res.status(500).json({ error: 'Error en el servidor' });
    }
  }

  static async register(req: Request, res: Response) {
    try {
      const { nombre, email, password } = req.body;

      if (!nombre || !email || !password) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
      }

      if (!validarPasswordComplejidad(password)) {
        return res.status(400).json({ error: 'La contraseña no cumple los requisitos de seguridad.' });
      }

      // Buscamos el rol de 'Observador' para asignarlo por defecto a nuevos registros
      const rol = await prisma.roles.findFirst({ where: { NombreRol: 'Observador' } });
      if (!rol) return res.status(500).json({ error: 'Error en la configuración de roles del sistema' });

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
        message: 'Usuario registrado con éxito', 
        nombre: nuevoUsuario.nombre 
      });

    } catch (error: any) {
      if (error.code === 'P2002') return res.status(400).json({ error: 'El email ya está registrado' });
      return res.status(500).json({ error: 'Error al procesar el registro' });
    }
  }

  static async forgotPassword(req: Request, res: Response) {
    try {
      const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
      if (!email) {
        return res.status(400).json({ error: 'El correo electrónico es obligatorio' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'El correo electrónico no es válido' });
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
        message: 'La contraseña ha sido restablecida con éxito.',
        nuevaPassword: nuevaPassword 
      });

    } catch (error) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
  }
}