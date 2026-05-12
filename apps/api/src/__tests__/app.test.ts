import request from 'supertest';
import { prisma } from '../lib/prisma';
import { simulacionService as simulacionTick } from '../services/simuladorTick.instance';
import { simulacionService as simulacionSvc } from '../services/simulacion.instance';
import { createApp } from '../app';

jest.mock('../lib/prisma');
jest.mock('../services/simuladorTick.instance', () => ({
  simulacionService: {
    getEstado: jest.fn(() => []),
    inicializarTrenes: jest.fn().mockResolvedValue(undefined),
    eliminarTrenDeMemoria: jest.fn(),
    pausarSimulacion: jest.fn(),
    reanudarSimulacion: jest.fn(),
    reaccionarABloqueosTrasCambioEventos: jest.fn().mockResolvedValue(undefined)
  }
}));
jest.mock('../services/simulacion.instance', () => ({
  simulacionService: {
    getEstado: jest.fn(() => []),
    tickManual: jest.fn().mockResolvedValue(undefined),
    iniciar: jest.fn().mockResolvedValue(undefined),
    detener: jest.fn()
  }
}));

const admin = { 'x-user-role': 'Admin' };
const observador = { 'x-user-role': 'Observador' };

describe('createApp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (prisma.estaciones.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.rutas.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.eventotramo.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.trenes.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.posiciontren_actual.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.usuarios.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.tramoruta.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.eventos.findMany as jest.Mock).mockResolvedValue([]);
  });

  it('expone GET /api/mapa/config', async () => {
    const res = await request(createApp()).get('/api/mapa/config');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ estaciones: [], recorridos: [], tramosBloqueados: [] });
  });

  it('monta /trenes (Observador)', async () => {
    const res = await request(createApp()).get('/trenes').set(observador);

    expect(res.status).toBe(200);
    expect(simulacionTick.getEstado).toHaveBeenCalled();
  });

  it('monta /simulacion/estado', async () => {
    const res = await request(createApp()).get('/simulacion/estado');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ simulacion: [] });
    expect(simulacionSvc.getEstado).toHaveBeenCalled();
  });

  it('monta /api/usuarios', async () => {
    const res = await request(createApp()).get('/api/usuarios').set(admin);

    expect(res.status).toBe(200);
    expect(prisma.usuarios.findMany).toHaveBeenCalled();
  });

  it('monta /api/estaciones', async () => {
    const res = await request(createApp()).get('/api/estaciones').set(admin);

    expect(res.status).toBe(200);
    expect(prisma.estaciones.findMany).toHaveBeenCalled();
  });

  it('monta /api/rutas', async () => {
    const res = await request(createApp()).get('/api/rutas').set(admin);

    expect(res.status).toBe(200);
    expect(prisma.rutas.findMany).toHaveBeenCalled();
  });

  it('monta /api/trenes (admin)', async () => {
    const res = await request(createApp()).get('/api/trenes').set(admin);

    expect(res.status).toBe(200);
    expect(prisma.trenes.findMany).toHaveBeenCalled();
  });

  it('monta /api/eventos/tramos/catalogo', async () => {
    const res = await request(createApp()).get('/api/eventos/tramos/catalogo').set(admin);

    expect(res.status).toBe(200);
    expect(prisma.tramoruta.findMany).toHaveBeenCalled();
  });
});
