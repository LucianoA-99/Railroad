import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';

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

/** Acepta `tramos` o, por compatibilidad, `eventotramo` crudo de Prisma. */
function normalizeTramoApi(t: unknown): EventoTramoRow {
  const o = t as Record<string, unknown>;
  const id = Number(o.idTramo ?? o.idTramoRuta);
  return {
    idTramo: Number.isFinite(id) ? id : 0,
    bloqueaPaso: o.bloqueaPaso !== false,
    etiqueta: typeof o.etiqueta === 'string' ? o.etiqueta : `Tramo #${id}`
  };
}

function normalizeEventoApi(x: unknown): EventoRow {
  const r = x as Record<string, unknown>;
  const rawTramos = r.tramos ?? r.eventotramo;
  const tramos: EventoTramoRow[] = Array.isArray(rawTramos)
    ? rawTramos.map(normalizeTramoApi).filter(t => t.idTramo > 0)
    : [];
  return {
    idEventos: Number(r.idEventos),
    tipo: String(r.tipo ?? ''),
    descripcion: (r.descripcion as string | null) ?? null,
    fechainicio: String(r.fechainicio ?? ''),
    fechafin: r.fechafin != null ? String(r.fechafin) : null,
    severidad: Number(r.severidad ?? 1),
    factorRetraso: r.factorRetraso != null ? Number(r.factorRetraso) : null,
    tramos
  };
}

function tramosPayloadOrdenado(tramos: { idTramo: number; bloqueaPaso: boolean }[]) {
  return [...tramos].sort((a, b) => a.idTramo - b.idTramo);
}

export const EventosManagementModal: React.FC<EventosManagementModalProps> = ({ isOpen, onClose }) => {
  const [eventos, setEventos] = useState<EventoRow[]>([]);
  const [catalogoTramos, setCatalogoTramos] = useState<TramoCatalogo[]>([]);
  const [loading, setLoading] = useState(false);
  const [cargandoEdicion, setCargandoEdicion] = useState(false);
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
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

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
      const rawList = (await resEv.json()) as unknown;
      const arr = Array.isArray(rawList) ? rawList : [];
      setEventos(arr.map(normalizeEventoApi));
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
    setFormFeedback(null);
    setEditItem(null);
    setCargandoEdicion(false);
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
      setFormFeedback({ variant: 'error', text: 'Ese tramo ya está en la lista.' });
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
    if (cargandoEdicion) return;
    setFormFeedback(null);
    if (!tipo.trim()) {
      setFormFeedback({ variant: 'error', text: 'El tipo es obligatorio.' });
      return;
    }
    if (!fechainicio) {
      setFormFeedback({ variant: 'error', text: 'La fecha y hora de inicio son obligatorias.' });
      return;
    }

    const fi = new Date(fechainicio).toISOString();
    let ff: string | null = null;
    if (fechafin) {
      ff = new Date(fechafin).toISOString();
    }

    const sev = Number(severidad);
    if (Number.isNaN(sev) || sev < 1) {
      setFormFeedback({ variant: 'error', text: 'Severidad inválida.' });
      return;
    }

    /**
     * Si el usuario eligió un tramo en el desplegable pero no pulsó «Agregar», igual lo mandamos
     * (era la causa típica de `tramos: []` en el POST aunque “había seleccionado”).
     */
    let listaTramosEfectiva = tramosSel;
    if (idTramoAgregar !== '') {
      const idSel = Number(idTramoAgregar);
      if (!Number.isNaN(idSel) && !tramosSel.some(x => x.idTramo === idSel)) {
        listaTramosEfectiva = [
          ...tramosSel,
          {
            idTramo: idSel,
            bloqueaPaso: bloqueaNuevo,
            etiqueta: etiquetaTramo(idSel)
          }
        ];
        setTramosSel(listaTramosEfectiva);
      }
    }

    const tramosPayload = listaTramosEfectiva.map(t => ({
      idTramo: t.idTramo,
      bloqueaPaso: t.bloqueaPaso
    }));

    const payload: Record<string, unknown> = {
      tipo: tipo.trim(),
      descripcion: descripcion.trim() || null,
      fechainicio: fi,
      fechafin: ff,
      severidad: sev
    };

    if (editItem) {
      const prev = tramosPayloadOrdenado(
        (editItem.tramos ?? []).map(t => ({ idTramo: t.idTramo, bloqueaPaso: t.bloqueaPaso }))
      );
      const next = tramosPayloadOrdenado(tramosPayload);
      if (JSON.stringify(prev) !== JSON.stringify(next)) {
        payload.tramos = tramosPayload;
      }
    } else {
      payload.tramos = tramosPayload;
    }

    if (factorRetraso.trim() !== '') {
      const f = Number(factorRetraso);
      if (Number.isNaN(f) || f <= 0) {
        setFormFeedback({ variant: 'error', text: 'El factor de retraso debe ser un número positivo.' });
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
        setFormFeedback({ variant: 'error', text: err.error || 'Error en la operación.' });
      }
    } catch (err) {
      console.error(err);
      setFormFeedback({ variant: 'error', text: 'No se pudo guardar el evento.' });
    }
  };

  const iniciarEdicion = async (ev: EventoRow) => {
    setFormFeedback(null);
    setCargandoEdicion(true);
    setIdTramoAgregar('');
    try {
      const res = await fetch(`${API}/${ev.idEventos}`, { headers, cache: 'no-store' });
      if (!res.ok) throw new Error('GET evento');
      const full = normalizeEventoApi(await res.json());
      setEditItem(full);
      setTipo(full.tipo);
      setDescripcion(full.descripcion ?? '');
      setFechainicio(toLocalInput(full.fechainicio));
      setFechafin(full.fechafin ? toLocalInput(full.fechafin) : '');
      setSeveridad(String(full.severidad));
      setFactorRetraso(full.factorRetraso != null ? String(full.factorRetraso) : '');
      setTramosSel(
        full.tramos.map(t => ({
          idTramo: t.idTramo,
          bloqueaPaso: t.bloqueaPaso,
          etiqueta: t.etiqueta || etiquetaTramo(t.idTramo)
        }))
      );
    } catch {
      setFormFeedback({
        variant: 'error',
        text: 'No se pudo cargar el evento. Revisá la consola o el servidor.',
      });
      setEditItem(null);
      setTramosSel([]);
    } finally {
      setCargandoEdicion(false);
    }
  };

  const ejecutarDeleteEvento = async () => {
    if (confirmDeleteId == null) return;
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'No se pudo eliminar.' });
        return;
      }
      await fetchTodo();
      requestMapaRefetch();
    } catch (e) {
      console.error(e);
      setFormFeedback({ variant: 'error', text: 'Error de red al eliminar el evento.' });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        title="Eliminar evento"
        message="¿Eliminar este evento? Esta acción no se puede deshacer desde la interfaz."
        confirmLabel="Eliminar"
        cancelLabel="Cancelar"
        danger
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => void ejecutarDeleteEvento()}
        data-testid="modal-eventos-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-eventos-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-eventos">
          <div style={styles.header}>
            <h2>Gestión de Eventos (Admin)</h2>
            <button type="button" onClick={onClose} style={styles.closeBtn} data-testid="modal-eventos-close">
              &times;
            </button>
          </div>

          {formFeedback && (
            <FormFeedbackBanner
              variant={formFeedback.variant}
              message={formFeedback.text}
              onDismiss={() => setFormFeedback(null)}
              data-testid="modal-eventos-feedback"
            />
          )}

          <form onSubmit={handleSubmit} style={styles.form} data-testid="modal-eventos-form">
          <input
            placeholder="Tipo (ej. obra, clima)"
            value={tipo}
            onChange={e => setTipo(e.target.value)}
            required
            data-testid="modal-eventos-input-tipo"
          />
          <textarea
            placeholder="Descripción (opcional)"
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            rows={2}
            data-testid="modal-eventos-textarea-descripcion"
          />
          <label style={styles.labelRow}>
            Inicio
            <input
              type="datetime-local"
              value={fechainicio}
              onChange={e => setFechainicio(e.target.value)}
              required
              data-testid="modal-eventos-input-fechainicio"
            />
          </label>
          <label style={styles.labelRow}>
            Fin (opcional)
            <input
              type="datetime-local"
              value={fechafin}
              onChange={e => setFechafin(e.target.value)}
              data-testid="modal-eventos-input-fechafin"
            />
          </label>
          <label style={styles.labelRow}>
            Severidad (1–255)
            <input
              type="number"
              min={1}
              max={255}
              value={severidad}
              onChange={e => setSeveridad(e.target.value)}
              data-testid="modal-eventos-input-severidad"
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
              data-testid="modal-eventos-input-factor-retraso"
            />
          </label>

          <div style={styles.tramosBox} data-testid="modal-eventos-tramos">
            <strong>Tramos afectados</strong>
            <p style={styles.hint}>
              Elegí un tramo y podés pulsar <strong>Agregar</strong> o guardar directo: si hay algo seleccionado en
              el desplegable, se incluye aunque no hayas pulsado Agregar. Si bloquea paso, el tren no cruza ese tramo
              mientras el evento esté vigente.
            </p>
            <div style={styles.addRow}>
              <select
                value={idTramoAgregar === '' ? '' : String(idTramoAgregar)}
                onChange={e =>
                  setIdTramoAgregar(e.target.value === '' ? '' : Number(e.target.value))
                }
                data-testid="modal-eventos-select-tramo"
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
                  data-testid="modal-eventos-checkbox-bloquea-nuevo"
                />
                Bloquea paso
              </label>
              <button type="button" onClick={agregarTramo} data-testid="modal-eventos-btn-agregar-tramo">
                Agregar
              </button>
            </div>
            <ul style={styles.tramoList} data-testid="modal-eventos-lista-tramos-seleccionados">
              {tramosSel.map(t => (
                <li key={t.idTramo} style={styles.tramoItem} data-testid={`modal-eventos-tramo-sel-${t.idTramo}`}>
                  <span style={styles.tramoEtiqueta}>{t.etiqueta}</span>
                  <label style={styles.inlineCheck}>
                    <input
                      type="checkbox"
                      checked={t.bloqueaPaso}
                      onChange={() => toggleBloquea(t.idTramo)}
                      data-testid={`modal-eventos-checkbox-bloquea-tramo-${t.idTramo}`}
                    />
                    Bloquea
                  </label>
                  <button
                    type="button"
                    onClick={() => quitarTramo(t.idTramo)}
                    style={styles.quitarBtn}
                    data-testid={`modal-eventos-btn-quitar-tramo-${t.idTramo}`}
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button type="submit" style={styles.saveBtn} disabled={cargandoEdicion} data-testid="modal-eventos-submit">
            {cargandoEdicion ? 'Cargando…' : editItem ? 'Actualizar evento' : 'Crear evento'}
          </button>
          {editItem && (
            <button type="button" onClick={resetForm} data-testid="modal-eventos-cancel-edit">
              Cancelar edición
            </button>
          )}
        </form>

        <div style={styles.listContainer} data-testid="modal-eventos-list">
          {loading ? (
            <p data-testid="modal-eventos-loading">Cargando...</p>
          ) : (
            <table style={styles.table} data-testid="modal-eventos-table">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Inicio</th>
                  <th>Fin</th>
                  <th title="Cantidad de tramos asociados al evento">N.º tramos</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {eventos.map(ev => (
                  <tr key={ev.idEventos} data-testid={`modal-eventos-row-${ev.idEventos}`}>
                    <td>{ev.tipo}</td>
                    <td style={styles.cellDate}>{new Date(ev.fechainicio).toLocaleString()}</td>
                    <td style={styles.cellDate}>
                      {ev.fechafin ? new Date(ev.fechafin).toLocaleString() : '—'}
                    </td>
                    <td style={styles.cellSmall}>{ev.tramos.length}</td>
                    <td>
                      <button
                        type="button"
                        disabled={cargandoEdicion}
                        onClick={() => void iniciarEdicion(ev)}
                        data-testid={`modal-eventos-btn-edit-${ev.idEventos}`}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(ev.idEventos)}
                        style={styles.deleteBtn}
                        data-testid={`modal-eventos-btn-delete-${ev.idEventos}`}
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
