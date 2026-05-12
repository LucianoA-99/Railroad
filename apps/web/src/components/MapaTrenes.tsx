import { useEffect, useState, useMemo } from 'react';
import { 
  MapContainer, 
  TileLayer, 
  Marker, 
  Popup, 
  Polyline, 
  CircleMarker, 
  useMapEvents 
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Componentes
import { ControlPanel } from './ControlPanel';

// API
import { getTrenes } from '../api/trenes.api';
import { MAPA_REFETCH_EVENT } from '../utils/mapRefetch';

// Assets
import trenIconoUrl from '../assets/tren.png';

// --- INTERFACES ---
interface Estacion {
  idEstacion: number;
  NombreEstacion: string;
  lat: number;
  lon: number;
  Accesible: boolean;
}

interface Recorrido {
  idRuta: number;
  nombre: string;
  estaciones: string[]; // Nombres de las estaciones para conectar
}

interface TramoBloqueado {
  idEventoTramo: number;
  tipoEvento: string;
  desde: [number, number];
  hasta: [number, number];
}

interface Tren {
  idTren: number;
  Nombre: string;
  Estado: string;
  VelocidadKmh: number;
  posicion?: { 
    lat: number; 
    lon: number; 
    progreso: number; 
  };
}

// --- MANEJADOR DE EVENTOS ---
function ZoomHandler({ setZoomLevel }: { setZoomLevel: (z: number) => void }) {
  const map = useMapEvents({
    zoomend: () => setZoomLevel(map.getZoom()),
  });
  return null;
}

const getTrenIcon = (estado: string, zoom: number) => {
  const size = zoom > 9 ? 30 : zoom > 7 ? 24 : 18;
  const filtro = estado === 'RUNNING' ? 'none' : 'grayscale(100%) opacity(0.6)';
  return L.divIcon({
    html: `<img src="${trenIconoUrl}" style="width:${size}px; height:${size}px; filter:${filtro}; transition: all 0.3s;" />`,
    className: 'tren-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

export default function MapaTrenes() {
  const [estaciones, setEstaciones] = useState<Estacion[]>([]);
  const [recorridos, setRecorridos] = useState<Recorrido[]>([]);
  const [tramosBloqueados, setTramosBloqueados] = useState<TramoBloqueado[]>([]);
  const [trenes, setTrenes] = useState<Tren[]>([]);
  const [zoomLevel, setZoomLevel] = useState(7);
  const [loading, setLoading] = useState(true);
  /**
   * react-leaflet no siempre aplica cambios de `center`/`positions` si la key de React no cambia.
   * Se incrementa en cada carga exitosa del config (incl. evento tras editar estaciones/rutas) para forzar remount.
   */
  const [capasEstaticasRevision, setCapasEstaticasRevision] = useState(0);

  // 1. Diccionario para buscar coordenadas por nombre (para las polilíneas)
  const estacionesDict = useMemo(() => {
    const dict: Record<string, [number, number]> = {};
    estaciones.forEach((est) => {
      dict[est.NombreEstacion] = [Number(est.lat), Number(est.lon)];
    });
    return dict;
  }, [estaciones]);

  // 2. Carga inicial + refresco cuando se guardan estaciones/rutas en el panel admin
  useEffect(() => {
    const loadMapaConfig = async (silent?: boolean) => {
      if (!silent) setLoading(true);
      try {
        const response = await fetch('http://localhost:3000/api/mapa/config', {
          cache: 'no-store',
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Error al cargar mapa');
        const data = await response.json();
        setEstaciones(Array.isArray(data.estaciones) ? data.estaciones : []);
        setRecorridos(Array.isArray(data.recorridos) ? data.recorridos : []);
        setTramosBloqueados(Array.isArray(data.tramosBloqueados) ? data.tramosBloqueados : []);
        setCapasEstaticasRevision(r => r + 1);
      } catch (error) {
        console.error('Error cargando configuración del mapa:', error);
      } finally {
        if (!silent) setLoading(false);
      }
    };
    void loadMapaConfig(false);
    const onRefetch = () => void loadMapaConfig(true);
    window.addEventListener(MAPA_REFETCH_EVENT, onRefetch);
    return () => window.removeEventListener(MAPA_REFETCH_EVENT, onRefetch);
  }, []);

  // Refresco periódico del config (tramos bloqueados / eventos sin disparar evento manual)
  useEffect(() => {
    const id = window.setInterval(() => {
      void fetch('http://localhost:3000/api/mapa/config', {
        cache: 'no-store',
        headers: { Accept: 'application/json' }
      })
        .then(r => (r.ok ? r.json() : null))
        .then(data => {
          if (!data) return;
          setTramosBloqueados(
            Array.isArray(data.tramosBloqueados) ? data.tramosBloqueados : []
          );
        })
        .catch(() => {});
    }, 45000);
    return () => window.clearInterval(id);
  }, []);

  // 3. Polling de trenes (Tiempo real)
  useEffect(() => {
    async function fetchTrenes() {
      try {
        const data = await getTrenes();
        setTrenes(data.trenes || []);
      } catch (error) {
        console.error("Error cargando trenes:", error);
      }
    }
    const interval = setInterval(fetchTrenes, 2000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px' }} data-testid="mapa-loading">
        Cargando Red Ferroviaria...
      </div>
    );
  }

  return (
    <div
      style={{ height: '100vh', width: '100%', background: '#aad3df', position: 'relative' }}
      data-testid="mapa-root"
    >
      <ControlPanel />
      <MapContainer
        center={[-32.8, -56.0]}
        zoom={7}
        minZoom={6}
        style={{ height: '100%', width: '100%' }}
        data-testid="mapa-leaflet-container"
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
        <ZoomHandler setZoomLevel={setZoomLevel} />

        {/* VÍAS (Polylines desde la DB) */}
        {recorridos.map((ruta) => {
          const posiciones = ruta.estaciones
            .map(nombre => estacionesDict[nombre])
            .filter(Boolean);

          return (
            <Polyline 
              key={`ruta-${ruta.idRuta}-${capasEstaticasRevision}`} 
              positions={posiciones} 
              pathOptions={{ color: '#d32f2f', weight: 2, opacity: 0.6, dashArray: '5, 10' }} 
            />
          );
        })}

        {/* Tramos con paso bloqueado (evento activo): resaltado encima de la vía */}
        {tramosBloqueados.map((tb) => (
          <Polyline
            key={`bloqueo-${tb.idEventoTramo}-${capasEstaticasRevision}`}
            positions={[tb.desde, tb.hasta]}
            pathOptions={{
              color: '#4b5563',
              weight: 10,
              opacity: 0.55,
              lineCap: 'round',
              lineJoin: 'round'
            }}
          >
            <Popup>
              <strong>Tramo bloqueado</strong>
              <br />
              {tb.tipoEvento}
            </Popup>
          </Polyline>
        ))}

        {/* ESTACIONES (Markers desde la DB) */}
        {estaciones.map((est) => (
          <CircleMarker 
            key={`est-${est.idEstacion}-${capasEstaticasRevision}-${Number(est.lat)}-${Number(est.lon)}`} 
            center={[Number(est.lat), Number(est.lon)]} 
            radius={zoomLevel > 8 ? 4 : 2}
            pathOptions={{ color: '#333', fillColor: est.Accesible ? '#fff' : '#999', fillOpacity: 1 }}
          >
            <Popup><strong>{est.NombreEstacion}</strong></Popup>
          </CircleMarker>
        ))}

        {/* TRENES (Tiempo Real) */}
        {trenes.map((tren) => {
        // Cambiamos 'posiciontren_actual' por 'posicion'
        const pos = tren.posicion; 
  
        if (!pos?.lat) return null;

        return (
        <Marker 
          key={tren.idTren} 
          position={[Number(pos.lat), Number(pos.lon)]} 
          icon={getTrenIcon(tren.Estado, zoomLevel)}
        >
        <Popup>
          <strong>{tren.Nombre}</strong><br/>
          Estado: {tren.Estado}<br/>
          Velocidad: {tren.VelocidadKmh} km/h
        </Popup>
        </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}