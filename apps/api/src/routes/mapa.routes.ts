import { Router } from 'express';
import { getMapaData } from '../controllers/mapa.controller';

const router = Router();

router.get('/config', getMapaData);

export default router;