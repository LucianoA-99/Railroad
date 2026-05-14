import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';

interface StationCatalogItem {
  idEstacion: number;
  NombreEstacion: string;
}

interface RouteRow {
  idRutas: number;
  NombreRuta: string;
  estaciones: { idEstacion: number; NombreEstacion: string; Orden: number }[];
}

interface RutasManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RutasManagementModal: React.FC<RutasManagementModalProps> = ({ isOpen, onClose }) => {
  const [routes, setRoutes] = useState<RouteRow[]>([]);
  const [stationCatalog, setStationCatalog] = useState<StationCatalogItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [editItem, setEditItem] = useState<RouteRow | null>(null);
  const [routeName, setRouteName] = useState('');
  const [orderedStationIds, setOrderedStationIds] = useState<number[]>([]);
  const [stationIdToAppend, setStationIdToAppend] = useState<number | ''>('');
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const API_RUTAS = 'http://localhost:3000/api/rutas';
  const API_EST = 'http://localhost:3000/api/estaciones';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const loadRoutesData = async () => {
    setLoading(true);
    try {
      const [resRutas, resEst] = await Promise.all([
        fetch(API_RUTAS, { headers, cache: 'no-store' }),
        fetch(API_EST, { headers, cache: 'no-store' })
      ]);
      if (!resRutas.ok) {
        const err = (await resRutas.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `Routes HTTP ${resRutas.status}`);
      }
      if (!resEst.ok) {
        const err = (await resEst.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `Stations HTTP ${resEst.status}`);
      }
      setRoutes((await resRutas.json()) as RouteRow[]);
      setStationCatalog((await resEst.json()) as StationCatalogItem[]);
    } catch (e) {
      console.error('Error loading routes data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) loadRoutesData();
  }, [isOpen]);

  const resetForm = () => {
    setFormFeedback(null);
    setEditItem(null);
    setRouteName('');
    setOrderedStationIds([]);
    setStationIdToAppend('');
  };

  const appendStationToPath = () => {
    if (stationIdToAppend === '') return;
    const id = Number(stationIdToAppend);
    if (orderedStationIds.includes(id)) {
      setFormFeedback({ variant: 'error', text: 'That station is already in the list.' });
      return;
    }
    setOrderedStationIds([...orderedStationIds, id]);
  };

  const moveStationUp = (index: number) => {
    if (index <= 0) return;
    const next = [...orderedStationIds];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    setOrderedStationIds(next);
  };

  const moveStationDown = (index: number) => {
    if (index >= orderedStationIds.length - 1) return;
    const next = [...orderedStationIds];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    setOrderedStationIds(next);
  };

  const removeStationAtIndex = (index: number) => {
    setOrderedStationIds(orderedStationIds.filter((_, i) => i !== index));
  };

  const resolveStationDisplayName = (id: number) =>
    stationCatalog.find(e => e.idEstacion === id)?.NombreEstacion ?? `#${id}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    if (!routeName.trim()) {
      setFormFeedback({ variant: 'error', text: 'Route name is required.' });
      return;
    }

    const hasPathStations = orderedStationIds.length > 0;
    if (hasPathStations && orderedStationIds.length < 2) {
      setFormFeedback({
        variant: 'error',
        text: 'If you build a path, you need at least 2 stations.',
      });
      return;
    }

    const method = editItem ? 'PATCH' : 'POST';
    const url = editItem ? `${API_RUTAS}/${editItem.idRutas}` : API_RUTAS;

    const body: Record<string, unknown> = { NombreRuta: routeName.trim() };
    if (editItem) {
      body.idEstaciones = orderedStationIds;
    } else {
      if (orderedStationIds.length > 0) body.idEstaciones = orderedStationIds;
    }

    try {
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(body)
      });
      if (res.ok) {
        await loadRoutesData();
        requestMapaRefetch();
        resetForm();
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'Operation failed.' });
      }
    } catch (error) {
      console.error('Error saving route:', error);
      setFormFeedback({ variant: 'error', text: 'Could not save the route.' });
    }
  };

  const confirmDeleteRoute = async () => {
    if (confirmDeleteId == null) return;
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`${API_RUTAS}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'Could not delete.' });
        return;
      }
      await loadRoutesData();
      requestMapaRefetch();
    } catch (error) {
      console.error('Error deleting route:', error);
      setFormFeedback({ variant: 'error', text: 'Network error while deleting the route.' });
    }
  };

  const beginEdit = (r: RouteRow) => {
    setFormFeedback(null);
    setEditItem(r);
    setRouteName(r.NombreRuta);
    setOrderedStationIds(r.estaciones.sort((a, b) => a.Orden - b.Orden).map(e => e.idEstacion));
    setStationIdToAppend('');
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        title="Delete route"
        message="Delete this route? Make sure it is not in use by trains or events."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => void confirmDeleteRoute()}
        data-testid="modal-rutas-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-rutas-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-rutas">
          <div style={styles.header}>
            <h2>Routes (Admin)</h2>
            <button type="button" onClick={onClose} style={styles.closeBtn} data-testid="modal-rutas-close">
              &times;
            </button>
          </div>

          {formFeedback && (
            <FormFeedbackBanner
              variant={formFeedback.variant}
              message={formFeedback.text}
              onDismiss={() => setFormFeedback(null)}
              data-testid="modal-rutas-feedback"
            />
          )}

          <form onSubmit={handleSubmit} style={styles.form} data-testid="modal-rutas-form">
          <input
            placeholder="Route name"
            value={routeName}
            onChange={e => setRouteName(e.target.value)}
            required
            data-testid="modal-rutas-input-nombre"
          />

          <div style={styles.pathBox} data-testid="modal-rutas-recorrido">
            <strong>Path (order)</strong>
            <p style={styles.hint}>
              Optional when creating: you can save the name only and edit later. If you add stations,
              you need at least 2. Each station can appear only once.
            </p>
            <div style={styles.addRow}>
              <select
                value={stationIdToAppend === '' ? '' : String(stationIdToAppend)}
                onChange={e =>
                  setStationIdToAppend(e.target.value === '' ? '' : Number(e.target.value))
                }
                data-testid="modal-rutas-select-estacion-agregar"
              >
                <option value="">Choose station…</option>
                {stationCatalog.map(es => (
                  <option key={es.idEstacion} value={es.idEstacion}>
                    {es.NombreEstacion}
                  </option>
                ))}
              </select>
              <button type="button" onClick={appendStationToPath} data-testid="modal-rutas-btn-agregar-estacion">
                Append
              </button>
            </div>
            <ol style={styles.orderList} data-testid="modal-rutas-orden-list">
              {orderedStationIds.map((id, idx) => (
                <li key={`${id}-${idx}`} style={styles.orderItem} data-testid={`modal-rutas-orden-item-${idx}`}>
                  <span>
                    {idx + 1}. {resolveStationDisplayName(id)}
                  </span>
                  <span>
                    <button type="button" onClick={() => moveStationUp(idx)} data-testid={`modal-rutas-btn-subir-${idx}`}>
                      ↑
                    </button>
                    <button type="button" onClick={() => moveStationDown(idx)} data-testid={`modal-rutas-btn-bajar-${idx}`}>
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => removeStationAtIndex(idx)}
                      style={styles.removeBtn}
                      data-testid={`modal-rutas-btn-quitar-${idx}`}
                    >
                      Remove
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <button type="submit" style={styles.saveBtn} data-testid="modal-rutas-submit">
            {editItem ? 'Update route' : 'Create route'}
          </button>
          {editItem && (
            <button type="button" onClick={resetForm} data-testid="modal-rutas-cancel-edit">
              Cancel edit
            </button>
          )}
        </form>

        <div style={styles.listContainer} data-testid="modal-rutas-list">
          {loading ? (
            <p data-testid="modal-rutas-loading">Loading...</p>
          ) : (
            <table style={styles.table} data-testid="modal-rutas-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Path</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {routes.map(r => (
                  <tr key={r.idRutas} data-testid={`modal-rutas-row-${r.idRutas}`}>
                    <td>{r.NombreRuta}</td>
                    <td style={styles.recorridoCell}>
                      {r.estaciones.length === 0
                        ? '—'
                        : r.estaciones
                            .sort((a, b) => a.Orden - b.Orden)
                            .map(e => e.NombreEstacion)
                            .join(' → ')}
                    </td>
                    <td>
                      <button type="button" onClick={() => beginEdit(r)} data-testid={`modal-rutas-btn-edit-${r.idRutas}`}>
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(r.idRutas)}
                        style={styles.deleteBtn}
                        data-testid={`modal-rutas-btn-delete-${r.idRutas}`}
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
    width: '85%',
    maxWidth: '900px',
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
    gap: '12px',
    marginBottom: '20px',
    padding: '15px',
    background: '#f9f9f9',
    borderRadius: '5px'
  },
  pathBox: { display: 'flex', flexDirection: 'column', gap: '8px' },
  hint: { margin: 0, fontSize: '0.85rem', color: '#555' },
  addRow: { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' },
  orderList: { margin: '8px 0 0 0', paddingLeft: '20px' },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '6px'
  },
  removeBtn: { color: '#c00', marginLeft: '4px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  recorridoCell: { fontSize: '0.9rem', maxWidth: '360px' },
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
    cursor: 'pointer',
    marginLeft: '6px'
  },
  listContainer: { marginTop: '8px' }
};
