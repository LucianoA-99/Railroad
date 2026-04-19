import { Router } from 'express';
import { EventosController } from '../controllers/eventos.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

const router = Router();

router.get('/tramos/catalogo', checkRol([ROLES.ADMIN]), EventosController.listTramosCatalogo);
router.get('/', checkRol([ROLES.ADMIN]), EventosController.getAll);
router.get('/:id', checkRol([ROLES.ADMIN]), EventosController.getById);
router.post('/', checkRol([ROLES.ADMIN]), EventosController.create);
router.patch('/:id', checkRol([ROLES.ADMIN]), EventosController.update);
router.delete('/:id', checkRol([ROLES.ADMIN]), EventosController.delete);

export default router;

//check