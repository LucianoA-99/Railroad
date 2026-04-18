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
import { simulacionService } from './services/simuladorTick.instance';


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

const startServer = async () => {
  try {
    console.log('⏳ Cargando estaciones en memoria y detectando trenes...');
    
    await simulacionService.inicializar();
    
    app.listen(3000, () => {
      console.log('🚀 Server corriendo en puerto 3000');
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();