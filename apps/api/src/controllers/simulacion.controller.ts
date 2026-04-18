import { Request, Response } from 'express';
import { simulacionService } from '../services/simulacion.instance';

export class SimulacionController {

  static async tick(req: Request, res: Response) {
    try {
      const { ms } = req.body;

      if (!ms || typeof ms !== 'number') {
        return res.status(400).json({
          error: 'ms debe ser un número'
        });
      }

      await simulacionService.tickManual(ms);

      return res.json({
        message: `Simulación avanzó ${ms} ms`
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Error al ejecutar tick'
      });
    }
  }

  static async start(req: Request, res: Response) {
    try {
      await simulacionService.iniciar();

      return res.json({
        message: 'Simulación iniciada'
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Error al iniciar simulación'
      });
    }
  }

  static async stop(req: Request, res: Response) {
    try {
      simulacionService.detener();

      return res.json({
        message: 'Simulación detenida'
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Error al detener simulación'
      });
    }
  }

  static async estado(req: Request, res: Response) {
    try {
      const estado = simulacionService.getEstado();

      return res.json({
        simulacion: estado
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Error al obtener estado'
      });
    }
  }
}