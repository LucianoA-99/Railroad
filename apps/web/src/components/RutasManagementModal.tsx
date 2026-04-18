import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';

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
    setEditItem(null);
    setNombre('');
    setOrdenIds([]);
    setIdParaAgregar('');
  };

  const agregarEstacion = () => {
    if (idParaAgregar === '') return;
    const id = Number(idParaAgregar);
    if (ordenIds.includes(id)) {
      alert('Esa estación ya está en la lista');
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
    if (!nombre.trim()) {
      alert('El nombre de la ruta es obligatorio');
      return;
    }

    const tieneRecorrido = ordenIds.length > 0;
    if (tieneRecorrido && ordenIds.length < 2) {
      alert('Si armás el recorrido, necesitás al menos 2 estaciones');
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
        alert(err.error || 'Error en la operación');
      }
    } catch (error) {
      console.error('Error al guardar ruta:', error);
      alert('No se pudo guardar la ruta.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar esta ruta?')) return;
    try {
      const res = await fetch(`${API_RUTAS}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        alert(err.error || 'No se pudo eliminar');
        return;
      }
      await fetchTodo();
      requestMapaRefetch();
    } catch (error) {
      console.error('Error al eliminar:', error);
    }
  };

  const iniciarEdicion = (r: RutaRow) => {
    setEditItem(r);
    setNombre(r.NombreRuta);
    setOrdenIds(r.estaciones.sort((a, b) => a.Orden - b.Orden).map(e => e.idEstacion));
    setIdParaAgregar('');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={styles.overlay}>
      <div className="modal-content" style={styles.modal}>
        <div style={styles.header}>
          <h2>Gestión de Rutas (Admin)</h2>
          <button type="button" onClick={onClose} style={styles.closeBtn}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Nombre de la ruta"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
          />

          <div style={styles.recorridoBox}>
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
              >
                <option value="">Elegir estación…</option>
                {catalogoEstaciones.map(es => (
                  <option key={es.idEstacion} value={es.idEstacion}>
                    {es.NombreEstacion}
                  </option>
                ))}
              </select>
              <button type="button" onClick={agregarEstacion}>
                Agregar al final
              </button>
            </div>
            <ol style={styles.ordenList}>
              {ordenIds.map((id, idx) => (
                <li key={`${id}-${idx}`} style={styles.ordenItem}>
                  <span>
                    {idx + 1}. {nombreEstacion(id)}
                  </span>
                  <span>
                    <button type="button" onClick={() => subir(idx)}>
                      ↑
                    </button>
                    <button type="button" onClick={() => bajar(idx)}>
                      ↓
                    </button>
                    <button type="button" onClick={() => quitar(idx)} style={styles.quitarBtn}>
                      Quitar
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <button type="submit" style={styles.saveBtn}>
            {editItem ? 'Actualizar ruta' : 'Crear ruta'}
          </button>
          {editItem && (
            <button type="button" onClick={resetForm}>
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
                  <th>Recorrido</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rutas.map(r => (
                  <tr key={r.idRutas}>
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
                      <button type="button" onClick={() => iniciarEdicion(r)}>
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(r.idRutas)}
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
