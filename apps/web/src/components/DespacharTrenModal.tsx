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
  const [pestana, setPestana] = useState<'uno' | 'varios'>('uno');

  const [trenes, setTrenes] = useState<TrenOption[]>([]);
  const [rutas, setRutas] = useState<RutaOption[]>([]);
  const [estaciones, setEstaciones] = useState<EstacionOpt[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);

  const [idTren, setIdTren] = useState<number | ''>('');
  const [idRuta, setIdRuta] = useState<number | ''>('');
  const [modo, setModo] = useState<ModoUnTren>('normal');
  /** '' = sin elegir; 'auto' = Montevideo por nombre; si no, id de estación como string */
  const [destinoHacia, setDestinoHacia] = useState<string>('');

  const [seleccionVarios, setSeleccionVarios] = useState<Record<number, boolean>>({});
  const [idRutaVarios, setIdRutaVarios] = useState<number | ''>('');
  const [destinoVarios, setDestinoVarios] = useState<string>('');

  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': userRole || 'Admin'
  };

  const cargarDatos = async () => {
    setLoading(true);
    try {
      const [resTrenes, resRutas, resEst] = await Promise.all([
        fetch('http://localhost:3000/api/trenes', { headers }),
        fetch('http://localhost:3000/api/rutas', { headers }),
        fetch('http://localhost:3000/api/estaciones', { headers })
      ]);
      if (!resTrenes.ok || !resRutas.ok || !resEst.ok) {
        throw new Error('No se pudieron cargar datos');
      }
      const listaTrenes = (await resTrenes.json()) as TrenOption[];
      const listaRutas = (await resRutas.json()) as RutaOption[];
      const listaEst = (await resEst.json()) as EstacionOpt[];
      setTrenes(listaTrenes);
      setRutas(listaRutas);
      setEstaciones(listaEst);
      if (listaTrenes.length === 1) setIdTren(listaTrenes[0].idTren);
      /**
       * No auto-rellenar `idRuta` en la pestaña "Un tren": si el fetch termina tarde (p. ej. red lenta),
       * pisaba un modo "hacia destino sin recorrido" y el POST mandaba `idRuta` + `haciaMontevideo`, con
       * comportamiento distinto al esperado en E2E y en "solo Montevideo".
       */
      if (listaRutas.length === 1) {
        setIdRutaVarios(listaRutas[0].idRutas);
      }
    } catch (e) {
      console.error(e);
      setFormFeedback({
        variant: 'error',
        text: 'Error al cargar datos. ¿API en marcha y sesión de admin?',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setFormFeedback(null);
    setPestana('uno');
    setIdTren('');
    setIdRuta('');
    setModo('normal');
    setDestinoHacia('');
    setSeleccionVarios({});
    setIdRutaVarios('');
    setDestinoVarios('');
    cargarDatos();
  }, [isOpen]);

  const toggleVarios = (id: number) => {
    setSeleccionVarios(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmitUno = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    if (idTren === '') {
      setFormFeedback({ variant: 'error', text: 'Elegí un tren.' });
      return;
    }
    if (modo !== 'hacia_destino' && idRuta === '') {
      setFormFeedback({
        variant: 'error',
        text: 'Elegí una ruta (obligatoria en modo normal o inverso).',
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
     * El backend usa `sentidoInverso` en DB; el simulador lo interpreta como:
     * true → fin de línea (última estación del orden), false → vuelta a la 1.ª.
     * Las etiquetas del modal siguen ese significado (no el nombre del campo).
     */
    if (modo === 'normal') {
      body.sentidoInverso = true;
    } else if (modo === 'inverso') {
      body.sentidoInverso = false;
    } else if (modo === 'hacia_destino') {
      if (destinoHacia === '') {
        setFormFeedback({ variant: 'error', text: 'Elegí la estación de destino.' });
        return;
      }
      if (destinoHacia === 'auto') {
        body.haciaMontevideo = true;
      } else {
        body.destinoEstacionId = Number(destinoHacia);
      }
    }

    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:3000/trenes/despachar', {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
      });
      const data = (await res.json()) as { message?: string; error?: string; details?: string; detalles?: unknown };
      if (!res.ok) {
        setFormFeedback({ variant: 'error', text: data.error || data.details || 'No se pudo despachar.' });
        return;
      }
      setFormFeedback({ variant: 'success', text: data.message || 'Listo.' });
      window.setTimeout(() => {
        onClose();
        setFormFeedback(null);
      }, 1400);
    } catch (err) {
      console.error(err);
      setFormFeedback({ variant: 'error', text: 'Error de red.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitVarios = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    const ids = Object.entries(seleccionVarios)
      .filter(([, v]) => v)
      .map(([k]) => Number(k));
    if (ids.length === 0) {
      setFormFeedback({ variant: 'error', text: 'Marcá al menos un tren.' });
      return;
    }
    if (destinoVarios === '') {
      setFormFeedback({ variant: 'error', text: 'Elegí la estación de destino.' });
      return;
    }

    const body: Record<string, unknown> = {
      idTrenes: ids
    };
    if (idRutaVarios !== '') {
      body.idRuta = Number(idRutaVarios);
    }
    if (destinoVarios !== 'auto') {
      body.destinoEstacionId = Number(destinoVarios);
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
        resultados?: { idTren: number; ok: boolean; error?: string }[];
      };
      if (!res.ok) {
        setFormFeedback({ variant: 'error', text: data.error || 'Error' });
        return;
      }
      const fallos = data.resultados?.filter(r => !r.ok) || [];
      if (fallos.length > 0) {
        setFormFeedback({
          variant: 'error',
          text: `${data.message || 'Operación con fallos.'}\nFallos: ${fallos.map(f => `#${f.idTren} ${f.error || ''}`).join('; ')}`,
        });
        return;
      }
      setFormFeedback({ variant: 'success', text: data.message || 'Despachados.' });
      window.setTimeout(() => {
        onClose();
        setFormFeedback(null);
      }, 1400);
    } catch (err) {
      console.error(err);
      setFormFeedback({ variant: 'error', text: 'Error de red.' });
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
          <h2 style={styles.title}>Despachar trenes</h2>
          <button
            type="button"
            onClick={onClose}
            style={styles.closeBtn}
            aria-label="Cerrar"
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
              setPestana('uno');
            }}
            style={pestana === 'uno' ? styles.tabActiva : styles.tab}
            data-testid="modal-despachar-tab-uno"
          >
            Un tren
          </button>
          <button
            type="button"
            onClick={() => {
              setFormFeedback(null);
              setPestana('varios');
            }}
            style={pestana === 'varios' ? styles.tabActiva : styles.tab}
            data-testid="modal-despachar-tab-varios"
          >
            Varios → destino
          </button>
        </div>

        {loading ? (
          <p data-testid="modal-despachar-loading">Cargando…</p>
        ) : pestana === 'uno' ? (
          <form onSubmit={handleSubmitUno} style={styles.form} data-testid="modal-despachar-form-uno">
            <p style={styles.lead}>
              <strong>Normal:</strong> hacia el fin del recorrido. <strong>Inverso:</strong> el viaje
              apunta a la 1.ª estación del recorrido.               <strong>Hacia destino:</strong> elegí la estación en la lista (o Montevideo autodetectado);
              <strong> no hace falta asignar ruta</strong> si solo querés ese destino.
            </p>

            <label style={styles.label}>
              Tren
              <select
                value={idTren === '' ? '' : String(idTren)}
                onChange={e => setIdTren(e.target.value === '' ? '' : Number(e.target.value))}
                required
                data-testid="modal-despachar-select-tren"
              >
                <option value="">Seleccionar…</option>
                {trenes.map(t => (
                  <option key={t.idTren} value={t.idTren}>
                    #{t.idTren} — {t.Nombre} ({t.Estado})
                  </option>
                ))}
              </select>
            </label>

            <label style={styles.label}>
              Ruta
              {modo === 'hacia_destino' && (
                <span style={{ fontWeight: 400, color: '#666' }}> (opcional si solo vas a un destino)</span>
              )}
              <select
                value={idRuta === '' ? '' : String(idRuta)}
                onChange={e => setIdRuta(e.target.value === '' ? '' : Number(e.target.value))}
                required={modo !== 'hacia_destino'}
                data-testid="modal-despachar-select-ruta"
              >
                <option value="">
                  {modo === 'hacia_destino' ? '(Sin recorrido — solo destino)' : 'Seleccionar…'}
                </option>
                {rutas.map(r => (
                  <option key={r.idRutas} value={r.idRutas}>
                    #{r.idRutas} — {r.NombreRuta}
                  </option>
                ))}
              </select>
            </label>

            <fieldset style={styles.fieldset} data-testid="modal-despachar-fieldset-modo">
              <legend>Modo</legend>
              <label style={styles.radio}>
                <input
                  type="radio"
                  name="modo"
                  checked={modo === 'normal'}
                  onChange={() => setModo('normal')}
                  data-testid="modal-despachar-modo-normal"
                />
                Normal (sentido del recorrido)
              </label>
              <label style={styles.radio}>
                <input
                  type="radio"
                  name="modo"
                  checked={modo === 'inverso'}
                  onChange={() => setModo('inverso')}
                  data-testid="modal-despachar-modo-inverso"
                />
                Sentido inverso (vuelta hacia la primera estación del recorrido)
              </label>
              <label style={styles.radio}>
                <input
                  type="radio"
                  name="modo"
                  checked={modo === 'hacia_destino'}
                  onChange={() => {
                    setModo('hacia_destino');
                    /** Ruta opcional: al cambiar de modo, no arrastrar idRuta previo ni auto-set tardío del fetch. */
                    setIdRuta('');
                  }}
                  data-testid="modal-despachar-modo-hacia-destino"
                />
                Hacia una estación destino (Montevideo u otra; ruta opcional)
              </label>
            </fieldset>

            {modo === 'hacia_destino' && (
              <div style={styles.boxDestino} data-testid="modal-despachar-box-destino">
                <label style={styles.label}>
                  Estación de destino
                  <select
                    value={destinoHacia}
                    onChange={e => setDestinoHacia(e.target.value)}
                    required
                    data-testid="modal-despachar-select-destino-hacia"
                  >
                    <option value="">Seleccioná la estación…</option>
                    {estaciones.map(es => (
                      <option key={es.idEstacion} value={String(es.idEstacion)}>
                        {es.NombreEstacion}
                      </option>
                    ))}
                    <option value="auto">Montevideo (autodetectar por nombre en la base)</option>
                  </select>
                </label>
              </div>
            )}

            <div style={styles.actions} data-testid="modal-despachar-actions-uno">
              <button type="button" onClick={onClose} style={styles.cancelBtn} data-testid="modal-despachar-cancel-uno">
                Cancelar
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
                {submitting ? '…' : '🚀 Despachar'}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmitVarios} style={styles.form} data-testid="modal-despachar-form-varios">
            <p style={styles.lead}>
              Marcá los trenes y elegí destino en la lista (o Montevideo autodetectado). La ruta es
              opcional.
            </p>

            <label style={styles.label}>
              Ruta común (opcional)
              <select
                value={idRutaVarios === '' ? '' : String(idRutaVarios)}
                onChange={e =>
                  setIdRutaVarios(e.target.value === '' ? '' : Number(e.target.value))
                }
                data-testid="modal-despachar-select-ruta-varios"
              >
                <option value="">(Sin recorrido — solo destino)</option>
                {rutas.map(r => (
                  <option key={r.idRutas} value={r.idRutas}>
                    #{r.idRutas} — {r.NombreRuta}
                  </option>
                ))}
              </select>
            </label>

            <label style={styles.label}>
              Estación de destino
              <select
                value={destinoVarios === '' ? '' : String(destinoVarios)}
                onChange={e => setDestinoVarios(e.target.value)}
                data-testid="modal-despachar-select-destino-varios"
              >
                <option value="">Seleccioná la estación…</option>
                {estaciones.map(es => (
                  <option key={es.idEstacion} value={String(es.idEstacion)}>
                    {es.NombreEstacion}
                  </option>
                ))}
                <option value="auto">Montevideo (autodetectar por nombre)</option>
              </select>
            </label>

            <div style={styles.listaVarios} data-testid="modal-despachar-lista-trenes">
              <strong>Trenes</strong>
              {trenes.map(t => (
                <label key={t.idTren} style={styles.check}>
                  <input
                    type="checkbox"
                    checked={!!seleccionVarios[t.idTren]}
                    onChange={() => toggleVarios(t.idTren)}
                    data-testid={`modal-despachar-checkbox-tren-${t.idTren}`}
                  />
                  #{t.idTren} — {t.Nombre}
                </label>
              ))}
            </div>

            <div style={styles.actions} data-testid="modal-despachar-actions-varios">
              <button type="button" onClick={onClose} style={styles.cancelBtn} data-testid="modal-despachar-cancel-varios">
                Cancelar
              </button>
              <button type="submit" style={styles.submitBtn} disabled={submitting} data-testid="modal-despachar-submit-varios">
                {submitting ? '…' : 'Despachar selección'}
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
  tabActiva: {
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
