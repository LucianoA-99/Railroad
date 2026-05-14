import React, { useState, useEffect } from 'react';
import { requestMapaRefetch } from '../utils/mapRefetch';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';

export interface EventoTramoRow {
  idTramo: number;
  bloqueaPaso: boolean;
  label: string;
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

/** Accepts `tramos` or raw Prisma `eventotramo`. Legacy `etiqueta` is mapped to `label`. */
function normalizeTramoApi(t: unknown): EventoTramoRow {
  const o = t as Record<string, unknown>;
  const id = Number(o.idTramo ?? o.idTramoRuta);
  const rawLabel = o.label ?? o.etiqueta;
  return {
    idTramo: Number.isFinite(id) ? id : 0,
    bloqueaPaso: o.bloqueaPaso !== false,
    label: typeof rawLabel === 'string' ? rawLabel : `Segment #${id}`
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

function orderSegmentsForPayload(tramos: { idTramo: number; bloqueaPaso: boolean }[]) {
  return [...tramos].sort((a, b) => a.idTramo - b.idTramo);
}

export const EventosManagementModal: React.FC<EventosManagementModalProps> = ({ isOpen, onClose }) => {
  const [eventos, setEventos] = useState<EventoRow[]>([]);
  const [segmentCatalog, setSegmentCatalog] = useState<TramoCatalogo[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [editItem, setEditItem] = useState<EventoRow | null>(null);

  const [tipo, setTipo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechainicio, setFechainicio] = useState('');
  const [fechafin, setFechafin] = useState('');
  const [severidad, setSeveridad] = useState('1');
  const [factorRetraso, setFactorRetraso] = useState('');
  const [segmentIdToAdd, setSegmentIdToAdd] = useState<number | ''>('');
  const [newSegmentBlocksPassage, setNewSegmentBlocksPassage] = useState(true);
  const [selectedSegments, setSelectedSegments] = useState<
    { idTramo: number; bloqueaPaso: boolean; label: string }[]
  >([]);
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const API = 'http://localhost:3000/api/eventos';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const loadEventsAndCatalog = async () => {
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
        throw new Error(err.error || `Catalog HTTP ${resTr.status}`);
      }
      const rawList = (await resEv.json()) as unknown;
      const arr = Array.isArray(rawList) ? rawList : [];
      setEventos(arr.map(normalizeEventoApi));
      setSegmentCatalog((await resTr.json()) as TramoCatalogo[]);
    } catch (e) {
      console.error('Error loading events:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) loadEventsAndCatalog();
  }, [isOpen]);

  const resetForm = () => {
    setFormFeedback(null);
    setEditItem(null);
    setLoadingEdit(false);
    setTipo('');
    setDescripcion('');
    setFechainicio('');
    setFechafin('');
    setSeveridad('1');
    setFactorRetraso('');
    setSegmentIdToAdd('');
    setNewSegmentBlocksPassage(true);
    setSelectedSegments([]);
  };

  const segmentDisplayLabel = (id: number) => {
    const t = segmentCatalog.find(c => c.idTramoRuta === id);
    if (!t) return `Segment #${id}`;
    return `${t.NombreRuta} · ${t.origen} → ${t.destino}`;
  };

  const addSelectedSegment = () => {
    if (segmentIdToAdd === '') return;
    const id = Number(segmentIdToAdd);
    if (selectedSegments.some(x => x.idTramo === id)) {
      setFormFeedback({ variant: 'error', text: 'That segment is already in the list.' });
      return;
    }
    setSelectedSegments([
      ...selectedSegments,
      { idTramo: id, bloqueaPaso: newSegmentBlocksPassage, label: segmentDisplayLabel(id) }
    ]);
  };

  const removeSegment = (idTramo: number) => {
    setSelectedSegments(selectedSegments.filter(t => t.idTramo !== idTramo));
  };

  const toggleSegmentBlock = (idTramo: number) => {
    setSelectedSegments(
      selectedSegments.map(t =>
        t.idTramo === idTramo ? { ...t, bloqueaPaso: !t.bloqueaPaso } : t
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loadingEdit) return;
    setFormFeedback(null);
    if (!tipo.trim()) {
      setFormFeedback({ variant: 'error', text: 'Type is required.' });
      return;
    }
    if (!fechainicio) {
      setFormFeedback({ variant: 'error', text: 'Start date and time are required.' });
      return;
    }

    const fi = new Date(fechainicio).toISOString();
    let ff: string | null = null;
    if (fechafin) {
      ff = new Date(fechafin).toISOString();
    }

    const sev = Number(severidad);
    if (Number.isNaN(sev) || sev < 1) {
      setFormFeedback({ variant: 'error', text: 'Invalid severity.' });
      return;
    }

    /**
     * If a segment is selected in the dropdown but the user did not click Add, we still send it
     * (typical cause of `tramos: []` on POST while something appeared selected).
     */
    let effectiveSegmentSelection = selectedSegments;
    if (segmentIdToAdd !== '') {
      const idSel = Number(segmentIdToAdd);
      if (!Number.isNaN(idSel) && !selectedSegments.some(x => x.idTramo === idSel)) {
        effectiveSegmentSelection = [
          ...selectedSegments,
          {
            idTramo: idSel,
            bloqueaPaso: newSegmentBlocksPassage,
            label: segmentDisplayLabel(idSel)
          }
        ];
        setSelectedSegments(effectiveSegmentSelection);
      }
    }

    const tramosPayload = effectiveSegmentSelection.map(t => ({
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
      const prev = orderSegmentsForPayload(
        (editItem.tramos ?? []).map(t => ({ idTramo: t.idTramo, bloqueaPaso: t.bloqueaPaso }))
      );
      const next = orderSegmentsForPayload(tramosPayload);
      if (JSON.stringify(prev) !== JSON.stringify(next)) {
        payload.tramos = tramosPayload;
      }
    } else {
      payload.tramos = tramosPayload;
    }

    if (factorRetraso.trim() !== '') {
      const f = Number(factorRetraso);
      if (Number.isNaN(f) || f <= 0) {
        setFormFeedback({ variant: 'error', text: 'Delay factor must be a positive number.' });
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
        await loadEventsAndCatalog();
        requestMapaRefetch();
        resetForm();
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'Operation failed.' });
      }
    } catch (err) {
      console.error(err);
      setFormFeedback({ variant: 'error', text: 'Could not save the event.' });
    }
  };

  const beginEdit = async (ev: EventoRow) => {
    setFormFeedback(null);
    setLoadingEdit(true);
    setSegmentIdToAdd('');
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
      setSelectedSegments(
        full.tramos.map(t => ({
          idTramo: t.idTramo,
          bloqueaPaso: t.bloqueaPaso,
          label: t.label || segmentDisplayLabel(t.idTramo)
        }))
      );
    } catch {
      setFormFeedback({
        variant: 'error',
        text: 'Could not load the event. Check the console or the server.',
      });
      setEditItem(null);
      setSelectedSegments([]);
    } finally {
      setLoadingEdit(false);
    }
  };

  const confirmDeleteEvent = async () => {
    if (confirmDeleteId == null) return;
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setFormFeedback({ variant: 'error', text: err.error || 'Could not delete.' });
        return;
      }
      await loadEventsAndCatalog();
      requestMapaRefetch();
    } catch (e) {
      console.error(e);
      setFormFeedback({ variant: 'error', text: 'Network error while deleting the event.' });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        title="Delete event"
        message="Delete this event? This cannot be undone from the UI."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => void confirmDeleteEvent()}
        data-testid="modal-eventos-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-eventos-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-eventos">
          <div style={styles.header}>
            <h2>Events (Admin)</h2>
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
            placeholder="Type (e.g. works, weather)"
            value={tipo}
            onChange={e => setTipo(e.target.value)}
            required
            data-testid="modal-eventos-input-tipo"
          />
          <textarea
            placeholder="Description (optional)"
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            rows={2}
            data-testid="modal-eventos-textarea-descripcion"
          />
          <label style={styles.labelRow}>
            Start
            <input
              type="datetime-local"
              value={fechainicio}
              onChange={e => setFechainicio(e.target.value)}
              required
              data-testid="modal-eventos-input-fechainicio"
            />
          </label>
          <label style={styles.labelRow}>
            End (optional)
            <input
              type="datetime-local"
              value={fechafin}
              onChange={e => setFechafin(e.target.value)}
              data-testid="modal-eventos-input-fechafin"
            />
          </label>
          <label style={styles.labelRow}>
            Severity (1–255)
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
            Delay factor (optional, e.g. 1.5; empty = none)
            <input
              type="text"
              inputMode="decimal"
              value={factorRetraso}
              onChange={e => setFactorRetraso(e.target.value)}
              placeholder="1.0"
              data-testid="modal-eventos-input-factor-retraso"
            />
          </label>

          <div style={styles.segmentsBox} data-testid="modal-eventos-tramos">
            <strong>Affected segments</strong>
            <p style={styles.hint}>
              Pick a segment and click <strong>Add</strong>, or save directly: if the dropdown has a selection, it is
              included even without Add. If “blocks passage” is checked, trains do not cross that segment while the
              event is active.
            </p>
            <div style={styles.addRow}>
              <select
                value={segmentIdToAdd === '' ? '' : String(segmentIdToAdd)}
                onChange={e =>
                  setSegmentIdToAdd(e.target.value === '' ? '' : Number(e.target.value))
                }
                data-testid="modal-eventos-select-tramo"
              >
                <option value="">Choose segment…</option>
                {segmentCatalog.map(t => (
                  <option key={t.idTramoRuta} value={t.idTramoRuta}>
                    {t.NombreRuta} · {t.origen} → {t.destino}
                  </option>
                ))}
              </select>
              <label style={styles.inlineCheck}>
                <input
                  type="checkbox"
                  checked={newSegmentBlocksPassage}
                  onChange={e => setNewSegmentBlocksPassage(e.target.checked)}
                  data-testid="modal-eventos-checkbox-bloquea-nuevo"
                />
                Blocks passage
              </label>
              <button type="button" onClick={addSelectedSegment} data-testid="modal-eventos-btn-agregar-tramo">
                Add
              </button>
            </div>
            <ul style={styles.segmentList} data-testid="modal-eventos-lista-tramos-seleccionados">
              {selectedSegments.map(t => (
                <li key={t.idTramo} style={styles.segmentItem} data-testid={`modal-eventos-tramo-sel-${t.idTramo}`}>
                  <span style={styles.segmentLabel}>{t.label}</span>
                  <label style={styles.inlineCheck}>
                    <input
                      type="checkbox"
                      checked={t.bloqueaPaso}
                      onChange={() => toggleSegmentBlock(t.idTramo)}
                      data-testid={`modal-eventos-checkbox-bloquea-tramo-${t.idTramo}`}
                    />
                    Blocks
                  </label>
                  <button
                    type="button"
                    onClick={() => removeSegment(t.idTramo)}
                    style={styles.removeBtn}
                    data-testid={`modal-eventos-btn-quitar-tramo-${t.idTramo}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button type="submit" style={styles.saveBtn} disabled={loadingEdit} data-testid="modal-eventos-submit">
            {loadingEdit ? 'Loading…' : editItem ? 'Update event' : 'Create event'}
          </button>
          {editItem && (
            <button type="button" onClick={resetForm} data-testid="modal-eventos-cancel-edit">
              Cancel edit
            </button>
          )}
        </form>

        <div style={styles.listContainer} data-testid="modal-eventos-list">
          {loading ? (
            <p data-testid="modal-eventos-loading">Loading...</p>
          ) : (
            <table style={styles.table} data-testid="modal-eventos-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Start</th>
                  <th>End</th>
                  <th title="Number of segments linked to the event"># segments</th>
                  <th>Actions</th>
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
                        disabled={loadingEdit}
                        onClick={() => void beginEdit(ev)}
                        data-testid={`modal-eventos-btn-edit-${ev.idEventos}`}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(ev.idEventos)}
                        style={styles.deleteBtn}
                        data-testid={`modal-eventos-btn-delete-${ev.idEventos}`}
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
  segmentsBox: { display: 'flex', flexDirection: 'column', gap: '8px' },
  hint: { margin: 0, fontSize: '0.85rem', color: '#555' },
  addRow: { display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' },
  inlineCheck: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' },
  segmentList: { margin: '8px 0 0 18px', padding: 0 },
  segmentItem: { marginBottom: '6px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' },
  segmentLabel: { flex: '1 1 200px', fontSize: '0.85rem' },
  removeBtn: { color: '#c00', background: 'none', border: 'none', cursor: 'pointer' },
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
