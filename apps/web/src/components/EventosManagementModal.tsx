import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';

export interface EventoTramoRow {
  idTramo: number;
  bloqueaPaso: boolean;
  etiqueta: string;
}

export interface EventoRow {
  idEventos: number;
  tipo: string;
  descripcion: string | null;
  fechainicio: string;
  fechafin: string | null;
  severidad: number;
  factorRetraso: number | null;
  tramos: EventoTramoRow[];
}

interface TramoCatalogo {
  idTramoRuta: number;
  idRuta: number;
  NombreRuta: string;
  ordenTramo: number;
  origen: string;
  destino: string;
  distancia_km: number;
}

interface EventosManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function toLocalInput(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export const EventosManagementModal: React.FC<EventosManagementModalProps> = ({ isOpen, onClose }) => {
  const [eventos, setEventos] = useState<EventoRow[]>([]);
  const [catalogoTramos, setCatalogoTramos] = useState<TramoCatalogo[]>([]);
  const [loading, setLoading] = useState(false);
  const [editItem, setEditItem] = useState<EventoRow | null>(null);

  const [tipo, setTipo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechainicio, setFechainicio] = useState('');
  const [fechafin, setFechafin] = useState('');
  const [severidad, setSeveridad] = useState('1');
  const [factorRetraso, setFactorRetraso] = useState('');
  const [idTramoAgregar, setIdTramoAgregar] = useState<number | ''>('');
  const [bloqueaNuevo, setBloqueaNuevo] = useState(true);
  const [tramosSel, setTramosSel] = useState<{ idTramo: number; bloqueaPaso: boolean; etiqueta: string }[]>([]);

  const API = 'http://localhost:3000/api/eventos';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const fetchTodo = async () => {
    setLoading(true);
    try {
      const [resEv, resTr] = await Promise.all([
        fetch(API, { headers, cache: 'no-store' }),
        fetch(`${API}/tramos/catalogo`, { headers, cache: 'no-store' })
      ]);
      if (!resEv.ok) {
        const err = (await resEv.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `Eventos HTTP ${resEv.status}`);
      }
      if (!resTr.ok) {
        const err = (await resTr.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `Catálogo HTTP ${resTr.status}`);
      }
      setEventos((await resEv.json()) as EventoRow[]);
      setCatalogoTramos((await resTr.json()) as TramoCatalogo[]);
    } catch (e) {
      console.error('Error cargando eventos:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchTodo();
  }, [isOpen]);

  const resetForm = () => {
    setEditItem(null);
    setTipo('');
    setDescripcion('');
    setFechainicio('');
    setFechafin('');
    setSeveridad('1');
    setFactorRetraso('');
    setIdTramoAgregar('');
    setBloqueaNuevo(true);
    setTramosSel([]);
  };

  const etiquetaTramo = (id: number) => {
    const t = catalogoTramos.find(c => c.idTramoRuta === id);
    if (!t) return `Tramo #${id}`;
    return `${t.NombreRuta} · ${t.origen} → ${t.destino}`;
  };

  const agregarTramo = () => {
    if (idTramoAgregar === '') return;
    const id = Number(idTramoAgregar);
    if (tramosSel.some(x => x.idTramo === id)) {
      alert('Ese tramo ya está en la lista');
      return;
    }
    setTramosSel([
      ...tramosSel,
      { idTramo: id, bloqueaPaso: bloqueaNuevo, etiqueta: etiquetaTramo(id) }
    ]);
  };

  const quitarTramo = (idTramo: number) => {
    setTramosSel(tramosSel.filter(t => t.idTramo !== idTramo));
  };

  const toggleBloquea = (idTramo: number) => {
    setTramosSel(
      tramosSel.map(t =>
        t.idTramo === idTramo ? { ...t, bloqueaPaso: !t.bloqueaPaso } : t
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipo.trim()) {
      alert('El tipo es obligatorio');
      return;
    }
    if (!fechainicio) {
      alert('La fecha/hora de inicio es obligatoria');
      return;
    }

    const fi = new Date(fechainicio).toISOString();
    let ff: string | null = null;
    if (fechafin) {
      ff = new Date(fechafin).toISOString();
    }

    const sev = Number(severidad);
    if (Number.isNaN(sev) || sev < 1) {
      alert('Severidad inválida');
      return;
    }

    const payload: Record<string, unknown> = {
      tipo: tipo.trim(),
      descripcion: descripcion.trim() || null,
      fechainicio: fi,
      fechafin: ff,
      severidad: sev,
      tramos: tramosSel.map(t => ({ idTramo: t.idTramo, bloqueaPaso: t.bloqueaPaso }))
    };

    if (factorRetraso.trim() !== '') {
      const f = Number(factorRetraso);
      if (Number.isNaN(f) || f <= 0) {
        alert('Factor de retraso debe ser un número positivo');
        return;
      }
      payload.factorRetraso = f;
    } else {
      payload.factorRetraso = null;
    }

    const method = editItem ? 'PATCH' : 'POST';
    const url = editItem ? `${API}/${editItem.idEventos}` : API;

    try {
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        await fetchTodo();
        requestMapaRefetch();
        resetForm();
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        alert(err.error || 'Error en la operación');
      }
    } catch (err) {
      console.error(err);
      alert('No se pudo guardar el evento.');
    }
  };

  const iniciarEdicion = (ev: EventoRow) => {
    setEditItem(ev);
    setTipo(ev.tipo);
    setDescripcion(ev.descripcion ?? '');
    setFechainicio(toLocalInput(ev.fechainicio));
    setFechafin(ev.fechafin ? toLocalInput(ev.fechafin) : '');
    setSeveridad(String(ev.severidad));
    setFactorRetraso(ev.factorRetraso != null ? String(ev.factorRetraso) : '');
    setTramosSel(
      ev.tramos.map(t => ({
        idTramo: t.idTramo,
        bloqueaPaso: t.bloqueaPaso,
        etiqueta: t.etiqueta
      }))
    );
    setIdTramoAgregar('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar este evento?')) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        alert(err.error || 'No se pudo eliminar');
        return;
      }
      await fetchTodo();
      requestMapaRefetch();
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={styles.overlay}>
      <div className="modal-content" style={styles.modal}>
        <div style={styles.header}>
          <h2>Gestión de Eventos (Admin)</h2>
          <button type="button" onClick={onClose} style={styles.closeBtn}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input placeholder="Tipo (ej. obra, clima)" value={tipo} onChange={e => setTipo(e.target.value)} required />
          <textarea
            placeholder="Descripción (opcional)"
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            rows={2}
          />
          <label style={styles.labelRow}>
            Inicio
            <input type="datetime-local" value={fechainicio} onChange={e => setFechainicio(e.target.value)} required />
          </label>
          <label style={styles.labelRow}>
            Fin (opcional)
            <input type="datetime-local" value={fechafin} onChange={e => setFechafin(e.target.value)} />
          </label>
          <label style={styles.labelRow}>
            Severidad (1–255)
            <input
              type="number"
              min={1}
              max={255}
              value={severidad}
              onChange={e => setSeveridad(e.target.value)}
            />
          </label>
          <label style={styles.labelRow}>
            Factor retraso (opcional, ej. 1.5; vacío = sin factor)
            <input
              type="text"
              inputMode="decimal"
              value={factorRetraso}
              onChange={e => setFactorRetraso(e.target.value)}
              placeholder="1.0"
            />
          </label>

          <div style={styles.tramosBox}>
            <strong>Tramos afectados</strong>
            <p style={styles.hint}>
              Podés dejar la lista vacía y editar después. Si bloquea paso, el tren no cruza el tramo mientras el
              evento esté vigente.
            </p>
            <div style={styles.addRow}>
              <select
                value={idTramoAgregar === '' ? '' : String(idTramoAgregar)}
                onChange={e =>
                  setIdTramoAgregar(e.target.value === '' ? '' : Number(e.target.value))
                }
              >
                <option value="">Elegir tramo…</option>
                {catalogoTramos.map(t => (
                  <option key={t.idTramoRuta} value={t.idTramoRuta}>
                    {t.NombreRuta} · {t.origen} → {t.destino}
                  </option>
                ))}
              </select>
              <label style={styles.inlineCheck}>
                <input
                  type="checkbox"
                  checked={bloqueaNuevo}
                  onChange={e => setBloqueaNuevo(e.target.checked)}
                />
                Bloquea paso
              </label>
              <button type="button" onClick={agregarTramo}>
                Agregar
              </button>
            </div>
            <ul style={styles.tramoList}>
              {tramosSel.map(t => (
                <li key={t.idTramo} style={styles.tramoItem}>
                  <span style={styles.tramoEtiqueta}>{t.etiqueta}</span>
                  <label style={styles.inlineCheck}>
                    <input
                      type="checkbox"
                      checked={t.bloqueaPaso}
                      onChange={() => toggleBloquea(t.idTramo)}
                    />
                    Bloquea
                  </label>
                  <button type="button" onClick={() => quitarTramo(t.idTramo)} style={styles.quitarBtn}>
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button type="submit" style={styles.saveBtn}>
            {editItem ? 'Actualizar evento' : 'Crear evento'}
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
                  <th>Tipo</th>
                  <th>Inicio</th>
                  <th>Fin</th>
                  <th>Tramos</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {eventos.map(ev => (
                  <tr key={ev.idEventos}>
                    <td>{ev.tipo}</td>
                    <td style={styles.cellDate}>{new Date(ev.fechainicio).toLocaleString()}</td>
                    <td style={styles.cellDate}>
                      {ev.fechafin ? new Date(ev.fechafin).toLocaleString() : '—'}
                    </td>
                    <td style={styles.cellSmall}>{ev.tramos.length}</td>
                    <td>
                      <button type="button" onClick={() => iniciarEdicion(ev)}>
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(ev.idEventos)}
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
    width: '90%',
    maxWidth: '960px',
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
  labelRow: { display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.9rem' },
  tramosBox: { display: 'flex', flexDirection: 'column', gap: '8px' },
  hint: { margin: 0, fontSize: '0.85rem', color: '#555' },
  addRow: { display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' },
  inlineCheck: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' },
  tramoList: { margin: '8px 0 0 18px', padding: 0 },
  tramoItem: { marginBottom: '6px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' },
  tramoEtiqueta: { flex: '1 1 200px', fontSize: '0.85rem' },
  quitarBtn: { color: '#c00', background: 'none', border: 'none', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  cellDate: { fontSize: '0.8rem', whiteSpace: 'nowrap' },
  cellSmall: { textAlign: 'center' },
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
