import { Request, Response, NextFunction } from 'express';

// Definición de roles según tu requerimiento
export enum ROLES {
  ADMIN = 'Admin',
  OBSERVADOR = 'Observador'
}

/**
 * Middleware para verificar si el usuario tiene los permisos necesarios.
 * @param rolesPermitidos Lista de nombres de roles que pueden acceder (ej: ['Admin'])
 */
export const checkRol = (rolesPermitidos: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Simulamos la obtención del rol desde un token o sesión. 
    // En un sistema real, esto vendría de req.user.rol tras validar un JWT.
    const userRol = req.headers['x-user-role'] as string; 

    if (!userRol || !rolesPermitidos.includes(userRol)) {
      return res.status(403).json({ 
        error: 'Acceso denegado', 
        mensaje: 'No tienes permisos suficientes para realizar esta acción' 
      });
    }
    next();
  };
};