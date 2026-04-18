import { Router } from 'express';
import { TrenesController } from '../controllers/trenes.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

/** ABM de trenes bajo /api/trenes (misma lógica que /trenes pero con listado admin y GET por id). */
const router = Router();

router.get('/', checkRol([ROLES.ADMIN]), TrenesController.listForAdmin);
router.get('/:id', checkRol([ROLES.ADMIN]), TrenesController.getByIdAdmin);
router.post('/', checkRol([ROLES.ADMIN]), TrenesController.create);
router.patch('/:id', checkRol([ROLES.ADMIN]), TrenesController.update);
router.delete('/:id', checkRol([ROLES.ADMIN]), TrenesController.delete);

export default router;
