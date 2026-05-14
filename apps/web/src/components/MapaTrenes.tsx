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

import { ControlPanel } from './ControlPanel';

import { getTrenes } from '../api/trenes.api';
import { MAPA_REFETCH_EVENT } from '../utils/mapRefetch';

import trainIconUrl from '../assets/tren.png';

// --- Types ---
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
  estaciones: string[]; // Station names to connect in order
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

function ZoomHandler({ setZoomLevel }: { setZoomLevel: (z: number) => void }) {
  const map = useMapEvents({
    zoomend: () => setZoomLevel(map.getZoom()),
  });
  return null;
}

const getTrenIcon = (estado: string, zoom: number) => {
  const size = zoom > 9 ? 30 : zoom > 7 ? 24 : 18;
  const cssFilter = estado === 'RUNNING' ? 'none' : 'grayscale(100%) opacity(0.6)';
  return L.divIcon({
    html: `<img src="${trainIconUrl}" style="width:${size}px; height:${size}px; filter:${cssFilter}; transition: all 0.3s;" />`,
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
   * react-leaflet may not apply `center` / position updates if the React element key stays the same.
   * Incremented on each successful config load (including after admin edits) to force a remount.
   */
  const [staticLayersRevision, setStaticLayersRevision] = useState(0);

  // Lookup coordinates by station name (for polylines)
  const estacionesDict = useMemo(() => {
    const dict: Record<string, [number, number]> = {};
    estaciones.forEach((est) => {
      dict[est.NombreEstacion] = [Number(est.lat), Number(est.lon)];
    });
    return dict;
  }, [estaciones]);

  // Initial load + refresh when stations/routes are saved in the admin panel
  useEffect(() => {
    const loadMapaConfig = async (silent?: boolean) => {
      if (!silent) setLoading(true);
      try {
        const response = await fetch('http://localhost:3000/api/mapa/config', {
          cache: 'no-store',
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Failed to load map config');
        const data = await response.json();
        setEstaciones(Array.isArray(data.estaciones) ? data.estaciones : []);
        setRecorridos(Array.isArray(data.recorridos) ? data.recorridos : []);
        setTramosBloqueados(Array.isArray(data.tramosBloqueados) ? data.tramosBloqueados : []);
        setStaticLayersRevision(r => r + 1);
      } catch (error) {
        console.error('Error loading map configuration:', error);
      } finally {
        if (!silent) setLoading(false);
      }
    };
    void loadMapaConfig(false);
    const onRefetch = () => void loadMapaConfig(true);
    window.addEventListener(MAPA_REFETCH_EVENT, onRefetch);
    return () => window.removeEventListener(MAPA_REFETCH_EVENT, onRefetch);
  }, []);

  // Periodic config refresh (blocked segments / events) without manual refetch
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

  // Train polling (near real-time)
  useEffect(() => {
    async function fetchTrenes() {
      try {
        const data = await getTrenes();
        setTrenes(data.trenes || []);
      } catch (error) {
        console.error('Error loading trains:', error);
      }
    }
    const interval = setInterval(fetchTrenes, 2000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px' }} data-testid="mapa-loading">
        Loading railway map…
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

        {/* Track polylines from API */}
        {recorridos.map((ruta) => {
          const posiciones = ruta.estaciones
            .map(nombre => estacionesDict[nombre])
            .filter(Boolean);

          return (
            <Polyline 
              key={`ruta-${ruta.idRuta}-${staticLayersRevision}`} 
              positions={posiciones} 
              pathOptions={{ color: '#d32f2f', weight: 2, opacity: 0.6, dashArray: '5, 10' }} 
            />
          );
        })}

        {/* Blocked segments (active event): highlight on top of track */}
        {tramosBloqueados.map((tb) => (
          <Polyline
            key={`bloqueo-${tb.idEventoTramo}-${staticLayersRevision}`}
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
              <strong>Blocked segment</strong>
              <br />
              {tb.tipoEvento}
            </Popup>
          </Polyline>
        ))}

        {/* Stations from API */}
        {estaciones.map((est) => (
          <CircleMarker 
            key={`est-${est.idEstacion}-${staticLayersRevision}-${Number(est.lat)}-${Number(est.lon)}`} 
            center={[Number(est.lat), Number(est.lon)]} 
            radius={zoomLevel > 8 ? 4 : 2}
            pathOptions={{ color: '#333', fillColor: est.Accesible ? '#fff' : '#999', fillOpacity: 1 }}
          >
            <Popup><strong>{est.NombreEstacion}</strong></Popup>
          </CircleMarker>
        ))}

        {/* Trains (polling) */}
        {trenes.map((tren) => {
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
          Status: {tren.Estado}<br/>
          Speed: {tren.VelocidadKmh} km/h
        </Popup>
        </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}