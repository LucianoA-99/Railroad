import { Router } from 'express';
import { TrenesController } from '../controllers/trenes.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

const router = Router();

// --- Public or observer routes ---
// Both roles can read trains
router.get('/', checkRol([ROLES.ADMIN, ROLES.OBSERVADOR]), TrenesController.getConEstado);

// --- Admin-only routes ---
// Only Admin can create, delete, or change state
router.post('/', checkRol([ROLES.ADMIN]), TrenesController.create);
router.delete('/:id', checkRol([ROLES.ADMIN]), TrenesController.delete);

router.patch('/:id/estado', checkRol([ROLES.ADMIN]), TrenesController.updateEstado);
router.patch('/:id', checkRol([ROLES.ADMIN]), TrenesController.update);

router.post('/despachar', checkRol([ROLES.ADMIN]), TrenesController.despachar);
router.post(
  '/despachar-varios-hacia-destino',
  checkRol([ROLES.ADMIN]),
  TrenesController.despacharVariosHaciaDestino
);

// Global simulation control
router.post('/pausar', checkRol([ROLES.ADMIN]), TrenesController.pausarSimulacion);
router.post('/reanudar', checkRol([ROLES.ADMIN]), TrenesController.reanudarSimulacion);

export default router;