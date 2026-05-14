import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';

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
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const API_BASE = 'http://localhost:3000/api/estaciones';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const loadStations = async () => {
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
      console.error('Error loading stations:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) loadStations();
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    const method = editItem ? 'PATCH' : 'POST';
    const url = editItem ? `${API_BASE}/${editItem.idEstacion}` : API_BASE;

    const lat = parseCoord(formData.lat);
    const lon = parseCoord(formData.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      setFormFeedback({
        variant: 'error',
        text: 'Latitude and longitude must be valid numbers (comma or dot as decimal separator).',
      });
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
        await loadStations();
        requestMapaRefetch();
        setEditItem(null);
        setFormData({ NombreEstacion: '', lat: '', lon: '', Accesible: false });
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'Operation failed.' });
      }
    } catch (error) {
      console.error('Error saving station:', error);
      setFormFeedback({
        variant: 'error',
        text: 'Could not save. Check the console or that the API is running.',
      });
    }
  };

  const confirmDeleteStation = async () => {
    if (confirmDeleteId == null) return;
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'Could not delete.' });
        return;
      }
      await loadStations();
      requestMapaRefetch();
    } catch (error) {
      console.error('Error deleting station:', error);
      setFormFeedback({ variant: 'error', text: 'Network error while deleting the station.' });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        title="Delete station"
        message="Delete this station? It is only allowed if it is not used on any route."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => void confirmDeleteStation()}
        data-testid="modal-estaciones-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-estaciones-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-estaciones">
          <div style={styles.header}>
            <h2>Stations (Admin)</h2>
            <button type="button" onClick={onClose} style={styles.closeBtn} data-testid="modal-estaciones-close">
              &times;
            </button>
          </div>

          {formFeedback && (
            <FormFeedbackBanner
              variant={formFeedback.variant}
              message={formFeedback.text}
              onDismiss={() => setFormFeedback(null)}
              data-testid="modal-estaciones-feedback"
            />
          )}

          <form onSubmit={handleSubmit} style={styles.form} data-testid="modal-estaciones-form">
          <input
            placeholder="Station name"
            value={formData.NombreEstacion}
            onChange={e => setFormData({ ...formData, NombreEstacion: e.target.value })}
            required
            data-testid="modal-estaciones-input-nombre"
          />
          <input
            placeholder="Latitude"
            type="text"
            inputMode="decimal"
            value={formData.lat}
            onChange={e => setFormData({ ...formData, lat: e.target.value })}
            required
            data-testid="modal-estaciones-input-lat"
          />
          <input
            placeholder="Longitude"
            type="text"
            inputMode="decimal"
            value={formData.lon}
            onChange={e => setFormData({ ...formData, lon: e.target.value })}
            required
            data-testid="modal-estaciones-input-lon"
          />
          <label style={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={formData.Accesible}
              onChange={e => setFormData({ ...formData, Accesible: e.target.checked })}
              data-testid="modal-estaciones-checkbox-accesible"
            />
            Accessible
          </label>
          <button type="submit" style={styles.saveBtn} data-testid="modal-estaciones-submit">
            {editItem ? 'Update station' : 'Create station'}
          </button>
          {editItem && (
            <button type="button" onClick={() => setEditItem(null)} data-testid="modal-estaciones-cancel-edit">
              Cancel edit
            </button>
          )}
        </form>

        <div style={styles.listContainer} data-testid="modal-estaciones-list">
          {loading ? (
            <p data-testid="modal-estaciones-loading">Loading...</p>
          ) : (
            <table style={styles.table} data-testid="modal-estaciones-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Lat</th>
                  <th>Lon</th>
                  <th>Accessible</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {estaciones.map(e => (
                  <tr key={e.idEstacion} data-testid={`modal-estaciones-row-${e.idEstacion}`}>
                    <td>{e.NombreEstacion}</td>
                    <td>{e.lat}</td>
                    <td>{e.lon}</td>
                    <td>{e.Accesible ? 'Yes' : 'No'}</td>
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
                        data-testid={`modal-estaciones-btn-edit-${e.idEstacion}`}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(e.idEstacion)}
                        style={styles.deleteBtn}
                        data-testid={`modal-estaciones-btn-delete-${e.idEstacion}`}
                      >
                        Delete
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
    </>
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
    zIndex: 1100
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
  },
  listContainer: { marginTop: '8px' }
};
