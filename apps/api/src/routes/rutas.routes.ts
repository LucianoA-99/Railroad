import { Router } from 'express';
import { RutasController } from '../controllers/rutas.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

const router = Router();

router.get('/', checkRol([ROLES.ADMIN]), RutasController.getAll);
router.get('/:id', checkRol([ROLES.ADMIN]), RutasController.getById);
router.post('/', checkRol([ROLES.ADMIN]), RutasController.create);
router.patch('/:id', checkRol([ROLES.ADMIN]), RutasController.update);
router.delete('/:id', checkRol([ROLES.ADMIN]), RutasController.delete);

export default router;
