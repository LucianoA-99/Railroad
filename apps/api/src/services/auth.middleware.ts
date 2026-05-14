import { Request, Response, NextFunction } from 'express';

export enum ROLES {
  ADMIN = 'Admin',
  OBSERVADOR = 'Observer'
}

/**
 * Middleware: checks `x-user-role` against allowed role names.
 */
export const checkRol = (rolesPermitidos: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRol = req.headers['x-user-role'] as string;

    if (!userRol || !rolesPermitidos.includes(userRol)) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You do not have permission to perform this action'
      });
    }
    next();
  };
};
