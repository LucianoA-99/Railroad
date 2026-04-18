import { Router } from 'express';
import { TrenesController } from '../controllers/trenes.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

const router = Router();

// --- RUTAS PÚBLICAS O PARA OBSERVADORES ---
// Ambos roles pueden ver los trenes
router.get('/', checkRol([ROLES.ADMIN, ROLES.OBSERVADOR]), TrenesController.getConEstado);

// --- RUTAS PROTEGIDAS (SOLO ADMIN) ---
// Solo el Admin puede crear, borrar o modificar estados
router.post('/', checkRol([ROLES.ADMIN]), TrenesController.create);
router.delete('/:id', checkRol([ROLES.ADMIN]), TrenesController.delete);

// El PATCH que estabas probando ahora requiere el header 'x-user-role': 'Admin'
router.patch('/:id/estado', checkRol([ROLES.ADMIN]), TrenesController.updateEstado);
router.patch('/:id', checkRol([ROLES.ADMIN]), TrenesController.update);

// Despachar también es una acción crítica
router.post('/despachar', checkRol([ROLES.ADMIN]), TrenesController.despachar);
router.post(
  '/despachar-varios-hacia-destino',
  checkRol([ROLES.ADMIN]),
  TrenesController.despacharVariosHaciaDestino
);

// Control global de simulación
router.post('/pausar', checkRol([ROLES.ADMIN]), TrenesController.pausarSimulacion);
router.post('/reanudar', checkRol([ROLES.ADMIN]), TrenesController.reanudarSimulacion);

export default router;