import { servicioSimulacionTren } from '../services/servicioSimulacionTren';

jest.mock('../services/simuladorTick', () => ({
  SimuladorTick: jest.fn().mockImplementation(() => ({
    eliminarTrenDeMemoria: jest.fn(),
    inicializarTrenes: jest.fn().mockResolvedValue(undefined),
    tick: jest.fn().mockResolvedValue(undefined),
    getEstado: jest.fn().mockReturnValue([{ trenId: 1, origen: 1, destino: 2, siguiente: null, progreso: 0 }])
  }))
}));

describe('servicioSimulacionTren', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('tickManual delega al simulador', async () => {
    const svc = new servicioSimulacionTren();
    await svc.tickManual(250);
    expect(svc.simulador.tick).toHaveBeenCalledWith(250);
  });

  it('getEstado delega al simulador', () => {
    const svc = new servicioSimulacionTren();
    const e = svc.getEstado();
    expect(e).toHaveLength(1);
    expect(svc.simulador.getEstado).toHaveBeenCalled();
  });

  it('eliminarTrenDeMemoria delega al simulador', () => {
    const svc = new servicioSimulacionTren();
    svc.eliminarTrenDeMemoria(9);
    expect(svc.simulador.eliminarTrenDeMemoria).toHaveBeenCalledWith(9);
  });

  it('detener sin interval previo no lanza', () => {
    const svc = new servicioSimulacionTren();
    svc.detener();
    svc.detener();
  });

  it('iniciar delega inicializarTrenes y detener limpia interval', async () => {
    jest.useFakeTimers();
    const svc = new servicioSimulacionTren();
    await svc.iniciar();
    expect(svc.simulador.inicializarTrenes).toHaveBeenCalled();
    svc.detener();
    await svc.iniciar();
    expect(svc.simulador.inicializarTrenes).toHaveBeenCalledTimes(2);
    svc.detener();
    jest.useRealTimers();
  });

  it('el interval periódico llama tick(1000)', async () => {
    jest.useFakeTimers();
    const svc = new servicioSimulacionTren();
    await svc.iniciar();
    jest.advanceTimersByTime(1000);
    await Promise.resolve();
    expect(svc.simulador.tick).toHaveBeenCalledWith(1000);
    svc.detener();
    jest.useRealTimers();
  });

  it('iniciar escribe log al arrancar la simulación', async () => {
    const log = jest.spyOn(console, 'log').mockImplementation();
    jest.useFakeTimers();
    const svc = new servicioSimulacionTren();
    await svc.iniciar();
    expect(log).toHaveBeenCalledWith('🚂 Simulación iniciada');
    svc.detener();
    log.mockRestore();
    jest.useRealTimers();
  });

  it('detener con interval activo limpia y escribe log', async () => {
    const log = jest.spyOn(console, 'log').mockImplementation();
    jest.useFakeTimers();
    const svc = new servicioSimulacionTren();
    await svc.iniciar();
    svc.detener();
    expect(log).toHaveBeenCalledWith('⛔ Simulación detenida');
    log.mockRestore();
    jest.useRealTimers();
  });
});
