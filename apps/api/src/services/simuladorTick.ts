import { prisma } from '../lib/prisma';
import { encontrarCamino, siguientePasoRecorridoLinea } from './pathfinding';
import { calcularDistancia } from '../utils/geometria';


type ModoRecorrido = 'normal' | 'inverso' | 'directo';

/** `acercar`: ir hasta el inicio del recorrido (1.ª estación en normal, última en inverso). `principal`: tramo hasta el destino final del viaje. */
type FaseRecorrido = 'acercar' | 'principal';

type EstadoInterno = {
  trenId: number;
  origen: number;
  /** Primera y última estación del orden del recorrido (rutaestacion). */
  primeraRuta: number;
  ultimaRuta: number;
  modo: ModoRecorrido;
  fase: FaseRecorrido;
  /** Destino lógico del viaje (mapa / API): fin de línea, vuelta, o estación elegida. */
  destinoFinalViaje: number;
  siguiente?: number;
  progreso: number;
  distanciaTramo?: number;
  tiempoTotalTramoMs: number;
  tiempoRestanteMs: number;
};

export class SimuladorTick {
  private estados = new Map<number, EstadoInterno>();
  private estacionesCache = new Map<number, { lat: number; lon: number }>();
  private sistemaPausado = false;
  private loopIniciado = false;

  /**
   * Inicia el intervalo de la simulación si no está corriendo.
   * También refresca los trenes desde la DB.
   */
  async iniciar() {
    if (this.loopIniciado) {
      await this.inicializarTrenes();
      return;
    }

    this.loopIniciado = true;
    console.log('🚀 Sistema de simulación activato (Ticks de 1s)');
    await this.inicializarTrenes();

    setInterval(async () => {
      if (this.sistemaPausado) return;
      await this.tick(1000); // Ejecutamos un tick que simula el paso de 1 segundo
    }, 1000);
  }

   // Métodos para control global
    pausarSimulacion() {
      this.sistemaPausado = true;
    }

    reanudarSimulacion() {
      this.sistemaPausado = false;
    }
  async inicializar() {
    await this.recargarCacheEstaciones();
    await this.iniciar(); // Carga trenes en memoria y arranca el loop (ver iniciar)
  }

  /** Recarga coordenadas de estaciones desde la DB (tras ABM de estaciones). */
  async recargarCacheEstaciones() {
    const ests = await prisma.estaciones.findMany();
    this.estacionesCache.clear();
    ests.forEach(e => {
      this.estacionesCache.set(e.idEstacion, {
        lat: Number(e.lat),
        lon: Number(e.lon)
      });
    });
  }

  async inicializarTrenes() {
    const ahora = new Date();
    const trenes = await prisma.trenes.findMany({
      where: { Estado: "RUNNING" },
      include: {
        trenruta: {
          where: {
            fechainicio: { lte: ahora },
            OR: [{ fechafin: null }, { fechafin: { gte: ahora } }]
          },
          include: {
            rutas: {
              include: { rutaestacion: { orderBy: { Orden: 'asc' } } }
            }
          }
        },
        posiciontren_actual: true
      }
    });

    for (const tren of trenes) {
      const ruta = tren.trenruta[0];
      if (!ruta) {
        this.estados.delete(tren.idTren);
        continue;
      }

      const orden = ruta.rutas?.rutaestacion;
      const tieneRecorrido = orden && orden.length > 0;
      const soloDestinoSinRuta =
        ruta.destinoPersonalizadoId != null && !tieneRecorrido;

      if (!tieneRecorrido && !soloDestinoSinRuta) {
        this.estados.delete(tren.idTren);
        continue;
      }

      let primeraId: number;
      let ultimaId: number;
      if (soloDestinoSinRuta) {
        const d = ruta.destinoPersonalizadoId!;
        primeraId = d;
        ultimaId = d;
      } else {
        const est = orden!;
        primeraId = est[0].idEstacion;
        ultimaId = est[est.length - 1].idEstacion;
      }

      let destinoFinalViaje: number;
      let modo: ModoRecorrido;
      if (ruta.destinoPersonalizadoId != null) {
        destinoFinalViaje = ruta.destinoPersonalizadoId;
        modo = 'directo';
      } else if (ruta.sentidoInverso) {
        /**
         * UI "sentido inverso" → en la práctica el recorrido hacia el fin de línea
         * (Orden asc: meta final = última estación).
         */
        destinoFinalViaje = ultimaId;
        modo = 'normal';
      } else {
        /**
         * UI "normal (sentido del recorrido)" → vuelta hacia la 1.ª estación del orden.
         */
        destinoFinalViaje = primeraId;
        modo = 'inverso';
      }

      const origenActual = tren.posiciontren_actual?.estacionActualId || primeraId;

      const faseInicial: FaseRecorrido =
        modo === 'directo'
          ? 'principal'
          : modo === 'normal'
            ? origenActual === primeraId
              ? 'principal'
              : 'acercar'
            : origenActual === ultimaId
              ? 'principal'
              : 'acercar';

      const estadoExistente = this.estados.get(tren.idTren);

      // Si el tren ya existe en memoria, actualizamos el viaje si cambió y SIEMPRE alineamos
      // posición/tramo con la DB. Si no, un segundo despacho (mismo destino) deja `siguiente=null`
      // en DB pero el RAM seguía el tramo anterior → p. ej. Canelones hacia Montevideo Central.
      if (estadoExistente) {
        if (
          estadoExistente.destinoFinalViaje !== destinoFinalViaje ||
          estadoExistente.modo !== modo ||
          estadoExistente.primeraRuta !== primeraId ||
          estadoExistente.ultimaRuta !== ultimaId
        ) {
          console.log(`🔄 Actualizando recorrido del Tren ${tren.idTren} → destino final ${destinoFinalViaje} (${modo})`);
          estadoExistente.destinoFinalViaje = destinoFinalViaje;
          estadoExistente.modo = modo;
          estadoExistente.primeraRuta = primeraId;
          estadoExistente.ultimaRuta = ultimaId;
          estadoExistente.fase = faseInicial;
        }

        const pos = tren.posiciontren_actual;
        const sigDb = pos?.siguienteEstacionId ?? undefined;
        const progDb = Number(pos?.progreso) || 0;
        estadoExistente.siguiente = sigDb;
        estadoExistente.progreso = progDb;
        estadoExistente.distanciaTramo = undefined;
        if (pos?.estacionActualId != null) {
          estadoExistente.origen = pos.estacionActualId;
        }

        let tiempoTotal = 0;
        let tiempoRestante = 0;
        if (sigDb != null && tren.VelocidadKmh > 0) {
          const coordsA = this.estacionesCache.get(estadoExistente.origen);
          const coordsB = this.estacionesCache.get(sigDb);
          if (coordsA && coordsB) {
            const distancia = calcularDistancia(coordsA.lat, coordsA.lon, coordsB.lat, coordsB.lon);
            tiempoTotal = (distancia / Number(tren.VelocidadKmh)) * 3600000;
            tiempoRestante = tiempoTotal * (1 - progDb);
          }
        }
        estadoExistente.tiempoTotalTramoMs = tiempoTotal;
        estadoExistente.tiempoRestanteMs = tiempoRestante;

        continue;
      }

      const siguienteId = tren.posiciontren_actual?.siguienteEstacionId;
      const progresoActual = Number(tren.posiciontren_actual?.progreso) || 0;

      let tiempoTotal = 0;
      let tiempoRestante = 0;

      // RECALCULAR TIEMPOS SI YA ESTABA EN CAMINO
      if (siguienteId && tren.VelocidadKmh > 0) {
        const coordsA = this.estacionesCache.get(origenActual);
        const coordsB = this.estacionesCache.get(siguienteId);

        if (coordsA && coordsB) {
          const distancia = calcularDistancia(coordsA.lat, coordsA.lon, coordsB.lat, coordsB.lon);
          tiempoTotal = (distancia / Number(tren.VelocidadKmh)) * 3600000;
          tiempoRestante = tiempoTotal * (1 - progresoActual);
        }
      }

      this.estados.set(tren.idTren, {
        trenId: tren.idTren,
        origen: origenActual,
        primeraRuta: primeraId,
        ultimaRuta: ultimaId,
        modo,
        fase: faseInicial,
        destinoFinalViaje,
        siguiente: siguienteId || undefined,
        progreso: progresoActual,
        tiempoRestanteMs: tiempoRestante,
        tiempoTotalTramoMs: tiempoTotal
      });
    }
  }

  /** Próxima meta en el grafo: acercar al cabo de línea adecuado, luego destino final del viaje. */
  private metaActualCamino(estado: EstadoInterno): number {
    if (estado.modo === 'directo') {
      return estado.destinoFinalViaje;
    }
    if (estado.modo === 'normal') {
      return estado.fase === 'acercar' ? estado.primeraRuta : estado.ultimaRuta;
    }
    return estado.fase === 'acercar' ? estado.ultimaRuta : estado.primeraRuta;
  }

  async tick(deltaMs: number) {
    const batchAcciones: any[] = [];

    for (const estado of this.estados.values()) {
      const tren = await prisma.trenes.findUnique({
        where: { idTren: estado.trenId },
        select: { idTren: true, Estado: true, VelocidadKmh: true }
      });

      if (!tren || tren.Estado !== "RUNNING") {
        this.estados.delete(estado.trenId);
        continue;
      }

      /** km/h desde DB; 0 = detenido en vías (no usar `|| 1`: antes 0 se interpretaba como 1 y la edición “no hacía nada”). */
      const rawVel = Number(tren.VelocidadKmh);
      const velocidadKm = Number.isFinite(rawVel) ? Math.max(0, Math.trunc(rawVel)) : 0;
      if (velocidadKm === 0) {
        continue;
      }
      const velocidadActual = velocidadKm;
      const ahoraTick = new Date();

      // CASO A: EL TREN YA ESTÁ EN MOVIMIENTO ENTRE DOS ESTACIONES
      if (estado.siguiente) {
        const tramoActivo = await prisma.tramoruta.findFirst({
          where: { idEstacionInicio: estado.origen, idEstacionFin: estado.siguiente },
          include: { eventotramo: { include: { eventos: true } } }
        });

        const obstruido = tramoActivo?.eventotramo.some(et => 
          et.bloqueaPaso && 
          et.eventos.fechainicio <= ahoraTick && 
          (!et.eventos.fechafin || et.eventos.fechafin >= ahoraTick)
        );

        if (obstruido) {
          console.log(`⛔ Tren ${estado.trenId} esperando: Tramo obstruido entre ${estado.origen} y ${estado.siguiente}`);
          continue; // Saltamos el update de progreso: el tren no avanza
        }
      }

      // CASO B: EL TREN LLEGÓ A UNA ESTACIÓN Y BUSCA EL SIGUIENTE TRAMO
      if (!estado.siguiente) {
        const meta = this.metaActualCamino(estado);
        const { resultado, grafo } = await encontrarCamino(estado.origen, meta);

        let siguiente: number | null = null;
        if (estado.modo === 'directo') {
          const pasoLinea = await siguientePasoRecorridoLinea(
            estado.origen,
            estado.destinoFinalViaje
          );
          if (pasoLinea != null) {
            const aristas = grafo[estado.origen] ?? grafo[Number(estado.origen)] ?? [];
            if (aristas.some(a => a.destino === pasoLinea)) {
              siguiente = pasoLinea;
            }
          }
        }
        if (siguiente == null) {
          if (!resultado || !resultado.camino[1]) {
            batchAcciones.push(prisma.trenes.update({ 
              where: { idTren: estado.trenId }, 
              data: { Estado: "STOPPED", VelocidadKmh: 0 } 
            }));
            this.estados.delete(estado.trenId);
            continue;
          }
          siguiente = resultado.camino[1];
        }

        const aristasOrigen = grafo[estado.origen] ?? grafo[Number(estado.origen)] ?? [];
        const tramo = aristasOrigen.find(t => t.destino === siguiente);

        if (tramo) {
          estado.siguiente = siguiente;
          estado.distanciaTramo = Number(tramo.distancia);
          // Mantenemos el progreso que venía de la DB si existe
          const progresoSeguro = Math.min(Math.max(estado.progreso, 0), 0.99);
          estado.tiempoTotalTramoMs = (estado.distanciaTramo / velocidadActual) * 3600000;
          // Calculamos el tiempo restante basado en el progreso actual
          estado.tiempoRestanteMs = estado.tiempoTotalTramoMs * (1 - progresoSeguro);
        } else {
          console.warn(
            `[SIM] Tren ${estado.trenId}: arista ${estado.origen}→${siguiente} no hallada en grafo; se detiene.`
          );
          batchAcciones.push(
            prisma.trenes.update({
              where: { idTren: estado.trenId },
              data: { Estado: 'STOPPED', VelocidadKmh: 0 }
            })
          );
          this.estados.delete(estado.trenId);
          continue;
        }
      }

      /**
       * Velocidad efectiva desde la DB en cada tick: si cambia (ej. edición a 3000 km/h),
       * se recalcula la duración del tramo actual manteniendo el % de avance.
       */
      if (
        estado.siguiente != null &&
        estado.distanciaTramo != null &&
        estado.distanciaTramo > 0
      ) {
        const totalMs = (estado.distanciaTramo / velocidadActual) * 3600000;
        estado.tiempoTotalTramoMs = Math.max(totalMs, 1);
        const p = Math.min(Math.max(estado.progreso, 0), 1);
        estado.tiempoRestanteMs = estado.tiempoTotalTramoMs * (1 - p);
      }

      // ACTUALIZAR PROGRESO
      estado.tiempoRestanteMs -= deltaMs;
      const totalMs = estado.tiempoTotalTramoMs || 1;
      estado.progreso = Math.min(Math.max((totalMs - estado.tiempoRestanteMs) / totalMs, 0), 1);

      // INTERPOLACIÓN DE COORDENADAS
      const coordsA = this.estacionesCache.get(estado.origen);
      const coordsB = this.estacionesCache.get(estado.siguiente!);

      if (coordsA && coordsB) {
        const latActual = coordsA.lat + (coordsB.lat - coordsA.lat) * estado.progreso;
        const lonActual = coordsA.lon + (coordsB.lon - coordsA.lon) * estado.progreso;

        // LOG DE QA PARA VER EN CONSOLA
        console.log(`[SIM] Tren ${tren.idTren} | Progreso: ${(estado.progreso * 100).toFixed(2)}% | Lat: ${latActual.toFixed(4)}`);

        batchAcciones.push(
          prisma.posiciontren_actual.update({
            where: { idTren: estado.trenId },
            data: { 
              lat: latActual.toString(), 
              lon: lonActual.toString(), 
              progreso: estado.progreso, 
              estacionActualId: estado.origen,
              siguienteEstacionId: estado.siguiente 
            }
          })
        );
      }

      // SI LLEGÓ A LA ESTACIÓN, PREPARAMOS EL SIGUIENTE TRAMO
      if (estado.tiempoRestanteMs <= 0) {
        console.log(`✨ Tren ${estado.trenId} llegó a estación ${estado.siguiente}`);
        estado.origen = estado.siguiente!;
        estado.siguiente = undefined;
        estado.progreso = 0;
        if (estado.modo === 'normal' && estado.fase === 'acercar' && estado.origen === estado.primeraRuta) {
          estado.fase = 'principal';
        } else if (estado.modo === 'inverso' && estado.fase === 'acercar' && estado.origen === estado.ultimaRuta) {
          estado.fase = 'principal';
        }
      }
    }

    if (batchAcciones.length > 0) {
      await Promise.allSettled(batchAcciones);
    }
  }

  public eliminarTrenDeMemoria(trenId: number) {
    this.estados.delete(trenId);
  }

  public getEstado() {
    return Array.from(this.estados.values()).map(e => ({
      trenId: e.trenId,
      origen: e.origen,
      /** Compatibilidad: destino lógico del viaje (no la meta intermedia del tramo). */
      destino: e.destinoFinalViaje,
      siguiente: e.siguiente,
      progreso: e.progreso
    }));
  }
}