import { SimuladorTick } from './simuladorTick';

/** Single instance used by the server and controllers (avoids circular import from index). */
export const simulacionService = new SimuladorTick();
