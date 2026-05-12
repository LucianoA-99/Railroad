import express from 'express';
import cors from 'cors';
import simulacionRoutes from './routes/simulacion.routes';
import trenesRoutes from './routes/trenes.routes';
import mapaRoutes from './routes/mapa.routes';
import usuariosRoutes from './routes/usuarios.routes';
import estacionesRoutes from './routes/estaciones.routes';
import rutasRoutes from './routes/rutas.routes';
import trenesMgmtRoutes from './routes/trenes-mgmt.routes';
import eventosRoutes from './routes/eventos.routes';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());

  app.use('/trenes', trenesRoutes);
  app.use('/simulacion', simulacionRoutes);
  app.use('/api/mapa', mapaRoutes);
  app.use('/api/usuarios', usuariosRoutes);
  app.use('/api/estaciones', estacionesRoutes);
  app.use('/api/rutas', rutasRoutes);
  app.use('/api/trenes', trenesMgmtRoutes);
  app.use('/api/eventos', eventosRoutes);

  return app;
}
