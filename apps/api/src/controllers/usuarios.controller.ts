import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';
import { validarPasswordComplejidad } from '../utils/auth.utils';

export class UsuariosController {
  
  static async getAll(req: Request, res: Response) {
    try {
      const users = await prisma.usuarios.findMany({
        where: { activo: true },
        include: { roles: true },
        orderBy: { nombre: 'asc' }
      });
      return res.json(users);
    } catch (error) {
      return res.status(500).json({ error: 'Error al obtener usuarios' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await prisma.usuarios.findUnique({
        where: { idUsuarios: Number(id) },
        include: { roles: true }
      });
      if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
      return res.json(user);
    } catch (error) {
      return res.status(500).json({ error: 'Error al obtener el usuario' });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { nombre, email, password, idRol } = req.body;

      if (!validarPasswordComplejidad(password)) {
        return res.status(400).json({ error: 'La contraseña no cumple los requisitos de seguridad.' });
      }

      // Validar que el rol existe
      const rolExiste = await prisma.roles.findUnique({
        where: { idRoles: Number(idRol) }
      });
      if (!rolExiste) {
        return res.status(400).json({ error: 'El idRol proporcionado no es válido.' });
      }

      const hash = await bcrypt.hash(password, 10);
      const nuevoUsuario = await prisma.usuarios.create({
        data: {
          nombre,
          email,
          passwordHash: hash,
          idRol: Number(idRol),
          activo: true
        }
      });

      // Retornamos el usuario sin el hash por seguridad
      const { passwordHash, ...usuarioSinPassword } = nuevoUsuario;
      return res.status(201).json(usuarioSinPassword);

    } catch (error: any) {
      if (error.code === 'P2002') return res.status(400).json({ error: 'El email ya está registrado' });
      return res.status(500).json({ error: 'Error al crear usuario' });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nombre, email, idRol, activo } = req.body;

      const actualizado = await prisma.usuarios.update({
        where: { idUsuarios: Number(id) },
        data: {
          nombre,
          email,
          idRol: idRol ? Number(idRol) : undefined,
          activo
        }
      });

      return res.json(actualizado);
    } catch (error) {
      return res.status(500).json({ error: 'Error al actualizar usuario' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      // Realizamos un borrado lógico (Soft Delete)
      await prisma.usuarios.update({
        where: { idUsuarios: Number(id) },
        data: { activo: false }
      });

      return res.json({ message: 'Usuario desactivado correctamente' });
    } catch (error) {
      return res.status(500).json({ error: 'Error al eliminar usuario' });
    }
  }
}