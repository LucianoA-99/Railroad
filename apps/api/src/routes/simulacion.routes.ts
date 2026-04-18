import { Router } from 'express';
import { SimulacionController } from '../controllers/simulacion.controller';

const router = Router();

router.post('/tick', SimulacionController.tick);
router.post('/start', SimulacionController.start);
router.post('/stop', SimulacionController.stop);
router.get('/estado', SimulacionController.estado);

export default router;