import { createApp } from './app';
import { simulacionService } from './services/simuladorTick.instance';

const app = createApp();

const startServer = async () => {
  try {
    console.log('⏳ Loading stations into memory and detecting trains...');

    await simulacionService.inicializar();

    app.listen(3000, () => {
      console.log('🚀 Server listening on port 3000');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
