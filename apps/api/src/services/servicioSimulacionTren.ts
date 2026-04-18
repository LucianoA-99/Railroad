import path from 'path';
import * as dotenv from 'dotenv';
import { prisma } from '../lib/prisma';
import { SimuladorTick } from './simuladorTick';

dotenv.config({ path: path.resolve(__dirname, '../../../../packages/database/.env') });

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error("DATABASE_URL no encontrada");

export class servicioSimulacionTren {

  public simulador = new SimuladorTick(); 
  private interval: NodeJS.Timeout | null = null;

  public eliminarTrenDeMemoria(trenId: number) {
    if (this.simulador) {
      this.simulador.eliminarTrenDeMemoria(trenId);
    }
  }

  async iniciar() {

    await this.simulador.inicializarTrenes();

    if (this.interval) return;

    this.interval = setInterval(async () => {
      await this.simulador.tick(1000);
    }, 1000);

    console.log("🚂 Simulación iniciada");
  }

  detener() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
      console.log("⛔ Simulación detenida");
    }
  }

  async tickManual(ms: number) {
    await this.simulador.tick(ms);
  }

  getEstado() {
    return this.simulador.getEstado();
  }
}