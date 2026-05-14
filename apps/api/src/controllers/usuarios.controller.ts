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
      return res.status(500).json({ error: 'Could not load users' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await prisma.usuarios.findUnique({
        where: { idUsuarios: Number(id) },
        include: { roles: true }
      });
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json(user);
    } catch (error) {
      return res.status(500).json({ error: 'Could not load user' });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { nombre, email, password, idRol } = req.body;

      if (!validarPasswordComplejidad(password)) {
        return res.status(400).json({ error: 'Password does not meet security requirements.' });
      }

      const rolExiste = await prisma.roles.findUnique({
        where: { idRoles: Number(idRol) }
      });
      if (!rolExiste) {
        return res.status(400).json({ error: 'The provided idRol is not valid.' });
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

      const { passwordHash, ...usuarioSinPassword } = nuevoUsuario;
      return res.status(201).json(usuarioSinPassword);

    } catch (error: any) {
      if (error.code === 'P2002') return res.status(400).json({ error: 'Email is already registered' });
      return res.status(500).json({ error: 'Could not create user' });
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
      return res.status(500).json({ error: 'Could not update user' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.usuarios.update({
        where: { idUsuarios: Number(id) },
        data: { activo: false }
      });

      return res.json({ message: 'User deactivated successfully' });
    } catch (error) {
      return res.status(500).json({ error: 'Could not deactivate user' });
    }
  }
}
