import path from 'path';
import * as dotenv from 'dotenv';
import { prisma } from '../lib/prisma';
import { SimuladorTick } from './simuladorTick';

dotenv.config({ path: path.resolve(__dirname, '../../../../packages/database/.env') });

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error('DATABASE_URL is not set');

export class servicioSimulacionTren {

  public simulador = new SimuladorTick(); 
  private interval: NodeJS.Timeout | null = null;

  public eliminarTrenDeMemoria(trenId: number) {
    this.simulador.eliminarTrenDeMemoria(trenId);
  }

  async iniciar() {

    await this.simulador.inicializarTrenes();

    if (this.interval) return;

    this.interval = setInterval(async () => {
      await this.simulador.tick(1000);
    }, 1000);

    console.log('🚂 Simulation started');
  }

  detener() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
      console.log('⛔ Simulation stopped');
    }
  }

  async tickManual(ms: number) {
    await this.simulador.tick(ms);
  }

  getEstado() {
    return this.simulador.getEstado();
  }
}