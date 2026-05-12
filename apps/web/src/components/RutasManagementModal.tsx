import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';

interface EstacionCatalogo {
  idEstacion: number;
  NombreEstacion: string;
}

interface RutaRow {
  idRutas: number;
  NombreRuta: string;
  estaciones: { idEstacion: number; NombreEstacion: string; Orden: number }[];
}

interface RutasManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RutasManagementModal: React.FC<RutasManagementModalProps> = ({ isOpen, onClose }) => {
  const [rutas, setRutas] = useState<RutaRow[]>([]);
  const [catalogoEstaciones, setCatalogoEstaciones] = useState<EstacionCatalogo[]>([]);
  const [loading, setLoading] = useState(false);
  const [editItem, setEditItem] = useState<RutaRow | null>(null);
  const [nombre, setNombre] = useState('');
  const [ordenIds, setOrdenIds] = useState<number[]>([]);
  const [idParaAgregar, setIdParaAgregar] = useState<number | ''>('');
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const API_RUTAS = 'http://localhost:3000/api/rutas';
  const API_EST = 'http://localhost:3000/api/estaciones';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const fetchTodo = async () => {
    setLoading(true);
    try {
      const [resRutas, resEst] = await Promise.all([
        fetch(API_RUTAS, { headers, cache: 'no-store' }),
        fetch(API_EST, { headers, cache: 'no-store' })
      ]);
      if (!resRutas.ok) {
        const err = (await resRutas.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `Rutas HTTP ${resRutas.status}`);
      }
      if (!resEst.ok) {
        const err = (await resEst.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `Estaciones HTTP ${resEst.status}`);
      }
      setRutas((await resRutas.json()) as RutaRow[]);
      setCatalogoEstaciones((await resEst.json()) as EstacionCatalogo[]);
    } catch (e) {
      console.error('Error cargando datos de rutas:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchTodo();
  }, [isOpen]);

  const resetForm = () => {
    setFormFeedback(null);
    setEditItem(null);
    setNombre('');
    setOrdenIds([]);
    setIdParaAgregar('');
  };

  const agregarEstacion = () => {
    if (idParaAgregar === '') return;
    const id = Number(idParaAgregar);
    if (ordenIds.includes(id)) {
      setFormFeedback({ variant: 'error', text: 'Esa estación ya está en la lista.' });
      return;
    }
    setOrdenIds([...ordenIds, id]);
  };

  const subir = (index: number) => {
    if (index <= 0) return;
    const next = [...ordenIds];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    setOrdenIds(next);
  };

  const bajar = (index: number) => {
    if (index >= ordenIds.length - 1) return;
    const next = [...ordenIds];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    setOrdenIds(next);
  };

  const quitar = (index: number) => {
    setOrdenIds(ordenIds.filter((_, i) => i !== index));
  };

  const nombreEstacion = (id: number) =>
    catalogoEstaciones.find(e => e.idEstacion === id)?.NombreEstacion ?? `#${id}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    if (!nombre.trim()) {
      setFormFeedback({ variant: 'error', text: 'El nombre de la ruta es obligatorio.' });
      return;
    }

    const tieneRecorrido = ordenIds.length > 0;
    if (tieneRecorrido && ordenIds.length < 2) {
      setFormFeedback({
        variant: 'error',
        text: 'Si armás el recorrido, necesitás al menos 2 estaciones.',
      });
      return;
    }

    const method = editItem ? 'PATCH' : 'POST';
    const url = editItem ? `${API_RUTAS}/${editItem.idRutas}` : API_RUTAS;

    const body: Record<string, unknown> = { NombreRuta: nombre.trim() };
    if (editItem) {
      body.idEstaciones = ordenIds;
    } else {
      if (ordenIds.length > 0) body.idEstaciones = ordenIds;
    }

    try {
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(body)
      });
      if (res.ok) {
        await fetchTodo();
        requestMapaRefetch();
        resetForm();
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'Error en la operación.' });
      }
    } catch (error) {
      console.error('Error al guardar ruta:', error);
      setFormFeedback({ variant: 'error', text: 'No se pudo guardar la ruta.' });
    }
  };

  const ejecutarDeleteRuta = async () => {
    if (confirmDeleteId == null) return;
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`${API_RUTAS}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'No se pudo eliminar.' });
        return;
      }
      await fetchTodo();
      requestMapaRefetch();
    } catch (error) {
      console.error('Error al eliminar:', error);
      setFormFeedback({ variant: 'error', text: 'Error de red al eliminar la ruta.' });
    }
  };

  const iniciarEdicion = (r: RutaRow) => {
    setFormFeedback(null);
    setEditItem(r);
    setNombre(r.NombreRuta);
    setOrdenIds(r.estaciones.sort((a, b) => a.Orden - b.Orden).map(e => e.idEstacion));
    setIdParaAgregar('');
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        title="Eliminar ruta"
        message="¿Eliminar esta ruta? Verificá que no esté en uso por trenes o eventos."
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        danger
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => void ejecutarDeleteRuta()}
        data-testid="modal-rutas-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-rutas-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-rutas">
          <div style={styles.header}>
            <h2>Gestión de Rutas (Admin)</h2>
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
            placeholder="Nombre de la ruta"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
            data-testid="modal-rutas-input-nombre"
          />

          <div style={styles.recorridoBox} data-testid="modal-rutas-recorrido">
            <strong>Recorrido (orden)</strong>
            <p style={styles.hint}>
              Opcional al crear: podés guardar solo el nombre y editar después. Si agregás estaciones,
              deben ser al menos 2. Cada estación solo puede aparecer una vez.
            </p>
            <div style={styles.addRow}>
              <select
                value={idParaAgregar === '' ? '' : String(idParaAgregar)}
                onChange={e =>
                  setIdParaAgregar(e.target.value === '' ? '' : Number(e.target.value))
                }
                data-testid="modal-rutas-select-estacion-agregar"
              >
                <option value="">Elegir estación…</option>
                {catalogoEstaciones.map(es => (
                  <option key={es.idEstacion} value={es.idEstacion}>
                    {es.NombreEstacion}
                  </option>
                ))}
              </select>
              <button type="button" onClick={agregarEstacion} data-testid="modal-rutas-btn-agregar-estacion">
                Agregar al final
              </button>
            </div>
            <ol style={styles.ordenList} data-testid="modal-rutas-orden-list">
              {ordenIds.map((id, idx) => (
                <li key={`${id}-${idx}`} style={styles.ordenItem} data-testid={`modal-rutas-orden-item-${idx}`}>
                  <span>
                    {idx + 1}. {nombreEstacion(id)}
                  </span>
                  <span>
                    <button type="button" onClick={() => subir(idx)} data-testid={`modal-rutas-btn-subir-${idx}`}>
                      ↑
                    </button>
                    <button type="button" onClick={() => bajar(idx)} data-testid={`modal-rutas-btn-bajar-${idx}`}>
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => quitar(idx)}
                      style={styles.quitarBtn}
                      data-testid={`modal-rutas-btn-quitar-${idx}`}
                    >
                      Quitar
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <button type="submit" style={styles.saveBtn} data-testid="modal-rutas-submit">
            {editItem ? 'Actualizar ruta' : 'Crear ruta'}
          </button>
          {editItem && (
            <button type="button" onClick={resetForm} data-testid="modal-rutas-cancel-edit">
              Cancelar edición
            </button>
          )}
        </form>

        <div style={styles.listContainer} data-testid="modal-rutas-list">
          {loading ? (
            <p data-testid="modal-rutas-loading">Cargando...</p>
          ) : (
            <table style={styles.table} data-testid="modal-rutas-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Recorrido</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rutas.map(r => (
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
                      <button type="button" onClick={() => iniciarEdicion(r)} data-testid={`modal-rutas-btn-edit-${r.idRutas}`}>
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(r.idRutas)}
                        style={styles.deleteBtn}
                        data-testid={`modal-rutas-btn-delete-${r.idRutas}`}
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
  recorridoBox: { display: 'flex', flexDirection: 'column', gap: '8px' },
  hint: { margin: 0, fontSize: '0.85rem', color: '#555' },
  addRow: { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' },
  ordenList: { margin: '8px 0 0 0', paddingLeft: '20px' },
  ordenItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '6px'
  },
  quitarBtn: { color: '#c00', marginLeft: '4px' },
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
