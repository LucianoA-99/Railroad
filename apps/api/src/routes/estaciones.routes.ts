import { Router } from 'express';
import { EstacionesController } from '../controllers/estaciones.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

const router = Router();

router.get('/', checkRol([ROLES.ADMIN]), EstacionesController.getAll);
router.get('/:id', checkRol([ROLES.ADMIN]), EstacionesController.getById);
router.post('/', checkRol([ROLES.ADMIN]), EstacionesController.create);
router.patch('/:id', checkRol([ROLES.ADMIN]), EstacionesController.update);
router.delete('/:id', checkRol([ROLES.ADMIN]), EstacionesController.delete);

export default router;
