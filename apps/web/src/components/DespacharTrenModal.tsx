import React, { useState, useEffect } from 'react';
import { FormFeedbackBanner } from './FormFeedbackBanner';

interface TrenOption {
  idTren: number;
  Nombre: string;
  Estado: string;
}

interface RutaOption {
  idRutas: number;
  NombreRuta: string;
}

interface EstacionOpt {
  idEstacion: number;
  NombreEstacion: string;
}

type ModoUnTren = 'normal' | 'inverso' | 'hacia_destino';

interface DespacharTrenModalProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: string;
}

export const DespacharTrenModal: React.FC<DespacharTrenModalProps> = ({
  isOpen,
  onClose,
  userRole
}) => {
  const [activeTab, setActiveTab] = useState<'uno' | 'varios'>('uno');

  const [trenes, setTrenes] = useState<TrenOption[]>([]);
  const [rutas, setRutas] = useState<RutaOption[]>([]);
  const [estaciones, setEstaciones] = useState<EstacionOpt[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);

  const [idTren, setIdTren] = useState<number | ''>('');
  const [idRuta, setIdRuta] = useState<number | ''>('');
  const [modo, setModo] = useState<ModoUnTren>('normal');
  /** '' = none; 'auto' = Montevideo by DB name match; otherwise station id as string */
  const [towardDestinationValue, setTowardDestinationValue] = useState<string>('');

  const [multiTrainSelection, setMultiTrainSelection] = useState<Record<number, boolean>>({});
  const [idRutaVarios, setIdRutaVarios] = useState<number | ''>('');
  const [batchDestinationValue, setBatchDestinationValue] = useState<string>('');

  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': userRole || 'Admin'
  };

  const loadModalData = async () => {
    setLoading(true);
    try {
      const [resTrenes, resRutas, resEst] = await Promise.all([
        fetch('http://localhost:3000/api/trenes', { headers }),
        fetch('http://localhost:3000/api/rutas', { headers }),
        fetch('http://localhost:3000/api/estaciones', { headers })
      ]);
      if (!resTrenes.ok || !resRutas.ok || !resEst.ok) {
        throw new Error('Could not load lists');
      }
      const listaTrenes = (await resTrenes.json()) as TrenOption[];
      const listaRutas = (await resRutas.json()) as RutaOption[];
      const listaEst = (await resEst.json()) as EstacionOpt[];
      setTrenes(listaTrenes);
      setRutas(listaRutas);
      setEstaciones(listaEst);
      if (listaTrenes.length === 1) setIdTren(listaTrenes[0].idTren);
      /**
       * Do not auto-fill `idRuta` on the “One train” tab: a slow fetch could overwrite “toward destination without route”
       * and the POST would send `idRuta` + `haciaMontevideo`, unlike E2E and “Montevideo only”.
       */
      if (listaRutas.length === 1) {
        setIdRutaVarios(listaRutas[0].idRutas);
      }
    } catch (e) {
      console.error(e);
      setFormFeedback({
        variant: 'error',
        text: 'Failed to load data. Is the API up and are you logged in as admin?',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setFormFeedback(null);
    setActiveTab('uno');
    setIdTren('');
    setIdRuta('');
    setModo('normal');
    setTowardDestinationValue('');
    setMultiTrainSelection({});
    setIdRutaVarios('');
    setBatchDestinationValue('');
    loadModalData();
  }, [isOpen]);

  const toggleMultiTrainSelection = (id: number) => {
    setMultiTrainSelection(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmitUno = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    if (idTren === '') {
      setFormFeedback({ variant: 'error', text: 'Select a train.' });
      return;
    }
    if (modo !== 'hacia_destino' && idRuta === '') {
      setFormFeedback({
        variant: 'error',
        text: 'Select a route (required in normal or reverse mode).',
      });
      return;
    }

    const body: Record<string, unknown> = {
      idTren: Number(idTren)
    };
    if (modo === 'normal' || modo === 'inverso') {
      body.idRuta = Number(idRuta);
    } else if (idRuta !== '') {
      body.idRuta = Number(idRuta);
    }

    /**
     * The API uses `sentidoInverso` for persistence; the simulator treats:
     * true → toward line end (last station in order), false → return toward the first.
     * Modal labels follow that meaning (not the raw field name).
     */
    if (modo === 'normal') {
      body.sentidoInverso = true;
    } else if (modo === 'inverso') {
      body.sentidoInverso = false;
    } else if (modo === 'hacia_destino') {
      if (towardDestinationValue === '') {
        setFormFeedback({ variant: 'error', text: 'Select a destination station.' });
        return;
      }
      if (towardDestinationValue === 'auto') {
        body.haciaMontevideo = true;
      } else {
        body.destinationStationId = Number(towardDestinationValue);
      }
    }

    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:3000/trenes/despachar', {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        details?: string;
        dispatch?: { trainId: number; routeId: number | null; mode: string; customDestinationStationId: number | null };
      };
      if (!res.ok) {
        setFormFeedback({ variant: 'error', text: data.error || data.details || 'Could not dispatch train.' });
        return;
      }
      setFormFeedback({ variant: 'success', text: data.message || 'Done.' });
      window.setTimeout(() => {
        onClose();
        setFormFeedback(null);
      }, 1400);
    } catch (err) {
      console.error(err);
      setFormFeedback({ variant: 'error', text: 'Network error.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitVarios = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    const ids = Object.entries(multiTrainSelection)
      .filter(([, v]) => v)
      .map(([k]) => Number(k));
    if (ids.length === 0) {
      setFormFeedback({ variant: 'error', text: 'Select at least one train.' });
      return;
    }
    if (batchDestinationValue === '') {
      setFormFeedback({ variant: 'error', text: 'Select a destination station.' });
      return;
    }

    const body: Record<string, unknown> = {
      idTrenes: ids
    };
    if (idRutaVarios !== '') {
      body.idRuta = Number(idRutaVarios);
    }
    if (batchDestinationValue !== 'auto') {
      body.destinationStationId = Number(batchDestinationValue);
    }

    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:3000/trenes/despachar-varios-hacia-destino', {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        results?: { trainId: number; ok: boolean; error?: string }[];
      };
      if (!res.ok) {
        setFormFeedback({ variant: 'error', text: data.error || 'Request failed' });
        return;
      }
      const failures = data.results?.filter(r => !r.ok) || [];
      if (failures.length > 0) {
        setFormFeedback({
          variant: 'error',
          text: `${data.message || 'Completed with failures.'}\nFailures: ${failures.map(f => `#${f.trainId} ${f.error || ''}`).join('; ')}`,
        });
        return;
      }
      setFormFeedback({ variant: 'success', text: data.message || 'Dispatched.' });
      window.setTimeout(() => {
        onClose();
        setFormFeedback(null);
      }, 1400);
    } catch (err) {
      console.error(err);
      setFormFeedback({ variant: 'error', text: 'Network error.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={styles.overlay}
      data-testid="modal-despachar-overlay"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={styles.modal} data-testid="modal-despachar" onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>Dispatch trains</h2>
          <button
            type="button"
            onClick={onClose}
            style={styles.closeBtn}
            aria-label="Close"
            data-testid="modal-despachar-close"
          >
            &times;
          </button>
        </div>

        {formFeedback && (
          <FormFeedbackBanner
            variant={formFeedback.variant}
            message={formFeedback.text}
            onDismiss={() => setFormFeedback(null)}
            data-testid="modal-despachar-feedback"
          />
        )}

        <div style={styles.tabs} data-testid="modal-despachar-tabs">
          <button
            type="button"
            onClick={() => {
              setFormFeedback(null);
              setActiveTab('uno');
            }}
            style={activeTab === 'uno' ? styles.tabActive : styles.tab}
            data-testid="modal-despachar-tab-uno"
          >
            One train
          </button>
          <button
            type="button"
            onClick={() => {
              setFormFeedback(null);
              setActiveTab('varios');
            }}
            style={activeTab === 'varios' ? styles.tabActive : styles.tab}
            data-testid="modal-despachar-tab-varios"
          >
            Many → destination
          </button>
        </div>

        {loading ? (
          <p data-testid="modal-despachar-loading">Loading…</p>
        ) : activeTab === 'uno' ? (
          <form onSubmit={handleSubmitUno} style={styles.form} data-testid="modal-despachar-form-uno">
            <p style={styles.lead}>
              <strong>Normal:</strong> toward the end of the line. <strong>Reverse:</strong> the run targets the{' '}
              <strong>first</strong> station on the route. <strong>Toward destination:</strong> pick a station (or
              Montevideo auto-detect); <strong>you can skip assigning a route</strong> if you only need that destination.
            </p>

            <label style={styles.label}>
              Train
              <select
                value={idTren === '' ? '' : String(idTren)}
                onChange={e => setIdTren(e.target.value === '' ? '' : Number(e.target.value))}
                required
                data-testid="modal-despachar-select-tren"
              >
                <option value="">Select…</option>
                {trenes.map(t => (
                  <option key={t.idTren} value={t.idTren}>
                    #{t.idTren} — {t.Nombre} ({t.Estado})
                  </option>
                ))}
              </select>
            </label>

            <label style={styles.label}>
              Route
              {modo === 'hacia_destino' && (
                <span style={{ fontWeight: 400, color: '#666' }}> (optional if you only need a destination)</span>
              )}
              <select
                value={idRuta === '' ? '' : String(idRuta)}
                onChange={e => setIdRuta(e.target.value === '' ? '' : Number(e.target.value))}
                required={modo !== 'hacia_destino'}
                data-testid="modal-despachar-select-ruta"
              >
                <option value="">
                  {modo === 'hacia_destino' ? '(No route — destination only)' : 'Select…'}
                </option>
                {rutas.map(r => (
                  <option key={r.idRutas} value={r.idRutas}>
                    #{r.idRutas} — {r.NombreRuta}
                  </option>
                ))}
              </select>
            </label>

            <fieldset style={styles.fieldset} data-testid="modal-despachar-fieldset-modo">
              <legend>Mode</legend>
              <label style={styles.radio}>
                <input
                  type="radio"
                  name="modo"
                  checked={modo === 'normal'}
                  onChange={() => setModo('normal')}
                  data-testid="modal-despachar-modo-normal"
                />
                Normal (along the route)
              </label>
              <label style={styles.radio}>
                <input
                  type="radio"
                  name="modo"
                  checked={modo === 'inverso'}
                  onChange={() => setModo('inverso')}
                  data-testid="modal-despachar-modo-inverso"
                />
                Reverse (return toward the first station on the route)
              </label>
              <label style={styles.radio}>
                <input
                  type="radio"
                  name="modo"
                  checked={modo === 'hacia_destino'}
                  onChange={() => {
                    setModo('hacia_destino');
                    /** Optional route: when switching mode, clear any previous route / late fetch auto-fill. */
                    setIdRuta('');
                  }}
                  data-testid="modal-despachar-modo-hacia-destino"
                />
                Toward a destination station (Montevideo or another; route optional)
              </label>
            </fieldset>

            {modo === 'hacia_destino' && (
              <div style={styles.boxDestino} data-testid="modal-despachar-box-destino">
                <label style={styles.label}>
                  Destination station
                  <select
                    value={towardDestinationValue}
                    onChange={e => setTowardDestinationValue(e.target.value)}
                    required
                    data-testid="modal-despachar-select-destino-hacia"
                  >
                    <option value="">Choose a station…</option>
                    {estaciones.map(es => (
                      <option key={es.idEstacion} value={String(es.idEstacion)}>
                        {es.NombreEstacion}
                      </option>
                    ))}
                    <option value="auto">Montevideo (match by name in the database)</option>
                  </select>
                </label>
              </div>
            )}

            <div style={styles.actions} data-testid="modal-despachar-actions-uno">
              <button type="button" onClick={onClose} style={styles.cancelBtn} data-testid="modal-despachar-cancel-uno">
                Cancel
              </button>
              <button
                type="submit"
                style={styles.submitBtn}
                disabled={
                  submitting ||
                  trenes.length === 0 ||
                  (modo !== 'hacia_destino' && rutas.length === 0)
                }
                data-testid="modal-despachar-submit-uno"
              >
                {submitting ? '…' : '🚀 Dispatch'}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmitVarios} style={styles.form} data-testid="modal-despachar-form-varios">
            <p style={styles.lead}>
              Select trains and a destination (or Montevideo auto-detect). A shared route is optional.
            </p>

            <label style={styles.label}>
              Shared route (optional)
              <select
                value={idRutaVarios === '' ? '' : String(idRutaVarios)}
                onChange={e =>
                  setIdRutaVarios(e.target.value === '' ? '' : Number(e.target.value))
                }
                data-testid="modal-despachar-select-ruta-varios"
              >
                <option value="">(No route — destination only)</option>
                {rutas.map(r => (
                  <option key={r.idRutas} value={r.idRutas}>
                    #{r.idRutas} — {r.NombreRuta}
                  </option>
                ))}
              </select>
            </label>

            <label style={styles.label}>
              Destination station
              <select
                value={batchDestinationValue === '' ? '' : String(batchDestinationValue)}
                onChange={e => setBatchDestinationValue(e.target.value)}
                data-testid="modal-despachar-select-destino-varios"
              >
                <option value="">Choose a station…</option>
                {estaciones.map(es => (
                  <option key={es.idEstacion} value={String(es.idEstacion)}>
                    {es.NombreEstacion}
                  </option>
                ))}
                <option value="auto">Montevideo (match by name)</option>
              </select>
            </label>

            <div style={styles.listaVarios} data-testid="modal-despachar-lista-trenes">
              <strong>Trains</strong>
              {trenes.map(t => (
                <label key={t.idTren} style={styles.check}>
                  <input
                    type="checkbox"
                    checked={!!multiTrainSelection[t.idTren]}
                    onChange={() => toggleMultiTrainSelection(t.idTren)}
                    data-testid={`modal-despachar-checkbox-tren-${t.idTren}`}
                  />
                  #{t.idTren} — {t.Nombre}
                </label>
              ))}
            </div>

            <div style={styles.actions} data-testid="modal-despachar-actions-varios">
              <button type="button" onClick={onClose} style={styles.cancelBtn} data-testid="modal-despachar-cancel-varios">
                Cancel
              </button>
              <button type="submit" style={styles.submitBtn} disabled={submitting} data-testid="modal-despachar-submit-varios">
                {submitting ? '…' : 'Dispatch selection'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1100,
    padding: '16px'
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '20px',
    maxWidth: '520px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  title: { margin: 0, fontSize: '1.15rem', color: '#2c3e50' },
  closeBtn: {
    border: 'none',
    background: 'transparent',
    fontSize: '26px',
    lineHeight: 1,
    cursor: 'pointer',
    color: '#7f8c8d'
  },
  tabs: { display: 'flex', gap: '8px', marginBottom: '14px' },
  tab: {
    flex: 1,
    padding: '8px',
    border: '1px solid #bdc3c7',
    borderRadius: '8px',
    background: '#f8f9fa',
    cursor: 'pointer'
  },
  tabActive: {
    flex: 1,
    padding: '8px',
    border: '1px solid #3498db',
    borderRadius: '8px',
    background: '#ebf5fb',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  lead: { margin: '0 0 14px 0', fontSize: '0.82rem', color: '#444', lineHeight: 1.45 },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  label: { display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem', fontWeight: 600, color: '#34495e' },
  fieldset: { border: '1px solid #ddd', borderRadius: '8px', padding: '10px', margin: 0 },
  radio: { display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'normal', marginBottom: '6px', cursor: 'pointer' },
  boxDestino: { padding: '10px', background: '#f9f9f9', borderRadius: '8px' },
  check: { display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'normal', cursor: 'pointer', marginBottom: '6px' },
  listaVarios: { display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '200px', overflowY: 'auto', padding: '8px', border: '1px solid #eee', borderRadius: '8px' },
  actions: { display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' },
  cancelBtn: {
    padding: '8px 14px',
    borderRadius: '6px',
    border: '1px solid #bdc3c7',
    background: '#fff',
    cursor: 'pointer'
  },
  submitBtn: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: 'none',
    background: '#27ae60',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer'
  }
};
