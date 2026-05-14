import React, { useState, useEffect } from 'react';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';

interface EstacionOpt {
  idEstacion: number;
  NombreEstacion: string;
}

export interface TrenAdminRow {
  idTren: number;
  Nombre: string;
  VelocidadKmh: number;
  Estado: string;
  posicion: {
    lat: number;
    lon: number;
    progreso: number;
    estacionActualId: number;
    siguienteEstacionId: number | null;
  } | null;
  rutaActiva: { idRutas: number; NombreRuta: string } | null;
}

interface TrenesManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ESTADOS = ['RUNNING', 'PAUSED', 'STOPPED'] as const;

export const TrenesManagementModal: React.FC<TrenesManagementModalProps> = ({ isOpen, onClose }) => {
  const [trenes, setTrenes] = useState<TrenAdminRow[]>([]);
  const [estaciones, setEstaciones] = useState<EstacionOpt[]>([]);
  const [loading, setLoading] = useState(false);
  const [editItem, setEditItem] = useState<TrenAdminRow | null>(null);
  const [nombre, setNombre] = useState('');
  const [velocidad, setVelocidad] = useState('0');
  const [estado, setEstado] = useState<string>('STOPPED');
  const [idEstacionInicial, setIdEstacionInicial] = useState<number | ''>('');
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const API_TRENES = 'http://localhost:3000/api/trenes';
  const API_EST = 'http://localhost:3000/api/estaciones';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const loadTrainsData = async () => {
    setLoading(true);
    try {
      const [resTrenes, resEst] = await Promise.all([
        fetch(API_TRENES, { headers, cache: 'no-store' }),
        fetch(API_EST, { headers, cache: 'no-store' })
      ]);
      if (!resTrenes.ok || !resEst.ok) return;
      setTrenes((await resTrenes.json()) as TrenAdminRow[]);
      setEstaciones((await resEst.json()) as EstacionOpt[]);
    } catch (e) {
      console.error('Error loading trains:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) loadTrainsData();
  }, [isOpen]);

  const resetForm = () => {
    setFormFeedback(null);
    setEditItem(null);
    setNombre('');
    setVelocidad('0');
    setEstado('STOPPED');
    setIdEstacionInicial('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    if (!nombre.trim()) {
      setFormFeedback({ variant: 'error', text: 'Name is required.' });
      return;
    }

    const v = Number(velocidad);
    if (Number.isNaN(v) || v < 0) {
      setFormFeedback({ variant: 'error', text: 'Invalid speed.' });
      return;
    }

    if (editItem) {
      try {
        const res = await fetch(`${API_TRENES}/${editItem.idTren}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({
            Nombre: nombre.trim(),
            VelocidadKmh: v,
            Estado: estado
          })
        });
        if (res.ok) {
          await loadTrainsData();
          resetForm();
        } else {
          const err = (await res.json()) as { error?: string };
          setFormFeedback({ variant: 'error', text: err.error || 'Could not update train.' });
        }
      } catch (err) {
        console.error(err);
        setFormFeedback({
          variant: 'error',
          text: 'Could not update train (network or server). Check the console.',
        });
      }
      return;
    }

    const body: Record<string, unknown> = {
      Nombre: nombre.trim(),
      VelocidadKmh: v
    };
    if (idEstacionInicial !== '') {
      body.idEstacionInicial = Number(idEstacionInicial);
    }

    try {
      const res = await fetch(API_TRENES, {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
      });
      if (res.ok) {
        await loadTrainsData();
        resetForm();
      } else {
        const err = (await res.json()) as { error?: string; details?: string };
        setFormFeedback({ variant: 'error', text: err.error || err.details || 'Could not create train.' });
      }
    } catch (err) {
      console.error(err);
      setFormFeedback({ variant: 'error', text: 'Could not create train.' });
    }
  };

  const confirmDeleteTrain = async () => {
    if (confirmDeleteId == null) return;
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`${API_TRENES}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string; detail?: string; details?: string };
        setFormFeedback({
          variant: 'error',
          text: err.error || err.detail || err.details || 'Could not delete train.',
        });
        return;
      }
      loadTrainsData();
    } catch (e) {
      console.error(e);
      setFormFeedback({ variant: 'error', text: 'Network error while deleting the train.' });
    }
  };

  const beginEdit = (t: TrenAdminRow) => {
    setFormFeedback(null);
    setEditItem(t);
    setNombre(t.Nombre);
    setVelocidad(String(t.VelocidadKmh));
    setEstado(t.Estado);
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        title="Delete train"
        message="Delete this train? It must be stopped and have no active route."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => void confirmDeleteTrain()}
        data-testid="modal-trenes-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-trenes-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-trenes">
          <div style={styles.header}>
            <h2>Trains (Admin)</h2>
            <button type="button" onClick={onClose} style={styles.closeBtn} data-testid="modal-trenes-close">
              &times;
            </button>
          </div>

          {formFeedback && (
            <FormFeedbackBanner
              variant={formFeedback.variant}
              message={formFeedback.text}
              onDismiss={() => setFormFeedback(null)}
              data-testid="modal-trenes-feedback"
            />
          )}

          <form onSubmit={handleSubmit} style={styles.form} data-testid="modal-trenes-form">
          <input
            placeholder="Train name"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
            data-testid="modal-trenes-input-nombre"
          />
          <input
            placeholder="Speed (km/h)"
            type="number"
            min={0}
            value={velocidad}
            onChange={e => setVelocidad(e.target.value)}
            required
            data-testid="modal-trenes-input-velocidad"
          />

          {editItem ? (
            <label style={styles.labelRow}>
              State:{' '}
              <select value={estado} onChange={e => setEstado(e.target.value)} data-testid="modal-trenes-select-estado">
                {ESTADOS.map(es => (
                  <option key={es} value={es}>
                    {es}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label style={styles.labelRow}>
              Initial station (optional; if unset, Montevideo is used when present in the DB)
              <select
                value={idEstacionInicial === '' ? '' : String(idEstacionInicial)}
                onChange={e =>
                  setIdEstacionInicial(e.target.value === '' ? '' : Number(e.target.value))
                }
                data-testid="modal-trenes-select-estacion-inicial"
              >
                <option value="">(Default: Montevideo)</option>
                {estaciones.map(es => (
                  <option key={es.idEstacion} value={es.idEstacion}>
                    {es.NombreEstacion}
                  </option>
                ))}
              </select>
            </label>
          )}

          <button type="submit" style={styles.saveBtn} data-testid="modal-trenes-submit">
            {editItem ? 'Update train' : 'Create train'}
          </button>
          {editItem && (
            <button type="button" onClick={resetForm} data-testid="modal-trenes-cancel-edit">
              Cancel edit
            </button>
          )}
        </form>

        <div style={styles.listContainer} data-testid="modal-trenes-list">
          {loading ? (
            <p data-testid="modal-trenes-loading">Loading...</p>
          ) : (
            <table style={styles.table} data-testid="modal-trenes-table">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Spd.</th>
                  <th>State</th>
                  <th>Active route</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {trenes.map(t => (
                  <tr key={t.idTren} data-testid={`modal-trenes-row-${t.idTren}`}>
                    <td>{t.idTren}</td>
                    <td>{t.Nombre}</td>
                    <td>{t.VelocidadKmh}</td>
                    <td>{t.Estado}</td>
                    <td style={styles.cellSmall}>{t.rutaActiva?.NombreRuta ?? '—'}</td>
                    <td>
                      <button type="button" onClick={() => beginEdit(t)} data-testid={`modal-trenes-btn-edit-${t.idTren}`}>
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(t.idTren)}
                        style={styles.deleteBtn}
                        data-testid={`modal-trenes-btn-delete-${t.idTren}`}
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
    maxWidth: '920px',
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
  labelRow: { display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  cellSmall: { fontSize: '0.85rem', maxWidth: '160px' },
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
