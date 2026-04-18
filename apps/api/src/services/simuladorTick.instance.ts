import { SimuladorTick } from './simuladorTick';

/** Instancia única usada por el servidor y los controladores (evita import circular desde index). */
export const simulacionService = new SimuladorTick();
