import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';

function parseCoord(value: string): number {
  const t = String(value).trim().replace(',', '.');
  const n = Number(t);
  return n;
}

interface Estacion {
  idEstacion: number;
  NombreEstacion: string;
  lat: number;
  lon: number;
  Accesible: boolean;
}

interface EstacionesManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EstacionesManagementModal: React.FC<EstacionesManagementModalProps> = ({
  isOpen,
  onClose
}) => {
  const [estaciones, setEstaciones] = useState<Estacion[]>([]);
  const [loading, setLoading] = useState(false);
  const [editItem, setEditItem] = useState<Estacion | null>(null);
  const [formData, setFormData] = useState({
    NombreEstacion: '',
    lat: '',
    lon: '',
    Accesible: false
  });

  const API_BASE = 'http://localhost:3000/api/estaciones';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const fetchEstaciones = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE, { headers, cache: 'no-store' });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      const data = (await res.json()) as Estacion[];
      setEstaciones(data);
    } catch (error) {
      console.error('Error cargando estaciones:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchEstaciones();
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editItem ? 'PATCH' : 'POST';
    const url = editItem ? `${API_BASE}/${editItem.idEstacion}` : API_BASE;

    const lat = parseCoord(formData.lat);
    const lon = parseCoord(formData.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      alert('Latitud y longitud deben ser números válidos (podés usar coma o punto decimal).');
      return;
    }

    const body = {
      NombreEstacion: formData.NombreEstacion.trim(),
      lat,
      lon,
      Accesible: formData.Accesible
    };

    try {
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(body)
      });

      if (res.ok) {
        await fetchEstaciones();
        requestMapaRefetch();
        setEditItem(null);
        setFormData({ NombreEstacion: '', lat: '', lon: '', Accesible: false });
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        alert(err.error || 'Error en la operación');
      }
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('No se pudo guardar. Revisá la consola o que la API esté en marcha.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar esta estación? (solo si no está en uso en rutas)')) return;
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        alert(err.error || 'No se pudo eliminar');
        return;
      }
      fetchEstaciones();
    } catch (error) {
      console.error('Error al eliminar:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={styles.overlay}>
      <div className="modal-content" style={styles.modal}>
        <div style={styles.header}>
          <h2>Gestión de Estaciones (Admin)</h2>
          <button type="button" onClick={onClose} style={styles.closeBtn}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Nombre de la estación"
            value={formData.NombreEstacion}
            onChange={e => setFormData({ ...formData, NombreEstacion: e.target.value })}
            required
          />
          <input
            placeholder="Latitud"
            type="text"
            inputMode="decimal"
            value={formData.lat}
            onChange={e => setFormData({ ...formData, lat: e.target.value })}
            required
          />
          <input
            placeholder="Longitud"
            type="text"
            inputMode="decimal"
            value={formData.lon}
            onChange={e => setFormData({ ...formData, lon: e.target.value })}
            required
          />
          <label style={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={formData.Accesible}
              onChange={e => setFormData({ ...formData, Accesible: e.target.checked })}
            />
            Accesible
          </label>
          <button type="submit" style={styles.saveBtn}>
            {editItem ? 'Actualizar estación' : 'Crear estación'}
          </button>
          {editItem && (
            <button type="button" onClick={() => setEditItem(null)}>
              Cancelar edición
            </button>
          )}
        </form>

        <div style={styles.listContainer}>
          {loading ? (
            <p>Cargando...</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Lat</th>
                  <th>Lon</th>
                  <th>Accesible</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {estaciones.map(e => (
                  <tr key={e.idEstacion}>
                    <td>{e.NombreEstacion}</td>
                    <td>{e.lat}</td>
                    <td>{e.lon}</td>
                    <td>{e.Accesible ? 'Sí' : 'No'}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => {
                          setEditItem(e);
                          setFormData({
                            NombreEstacion: e.NombreEstacion,
                            lat: String(e.lat),
                            lon: String(e.lon),
                            Accesible: e.Accesible
                          });
                        }}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(e.idEstacion)}
                        style={styles.deleteBtn}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  modal: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    width: '80%',
    maxWidth: '800px',
    maxHeight: '90vh',
    overflowY: 'auto'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #eee',
    marginBottom: '15px'
  },
  closeBtn: { background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
    padding: '15px',
    background: '#f9f9f9',
    borderRadius: '5px'
  },
  checkboxRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  saveBtn: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  deleteBtn: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};
