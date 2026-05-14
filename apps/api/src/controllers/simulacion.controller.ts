import { Request, Response } from 'express';
import { simulacionService } from '../services/simulacion.instance';

export class SimulacionController {

  static async tick(req: Request, res: Response) {
    try {
      const { ms } = req.body;

      if (!ms || typeof ms !== 'number') {
        return res.status(400).json({
          error: 'ms must be a number'
        });
      }

      await simulacionService.tickManual(ms);

      return res.json({
        message: `Simulation advanced ${ms} ms`
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Could not run tick'
      });
    }
  }

  static async start(req: Request, res: Response) {
    try {
      await simulacionService.iniciar();

      return res.json({
        message: 'Simulation started'
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Could not start simulation'
      });
    }
  }

  static async stop(req: Request, res: Response) {
    try {
      simulacionService.detener();

      return res.json({
        message: 'Simulation stopped'
      });

    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: 'Could not stop simulation'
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
        error: 'Could not get simulation state'
      });
    }
  }
}
