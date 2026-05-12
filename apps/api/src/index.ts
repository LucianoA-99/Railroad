import { createApp } from './app';
import { simulacionService } from './services/simuladorTick.instance';

const app = createApp();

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
