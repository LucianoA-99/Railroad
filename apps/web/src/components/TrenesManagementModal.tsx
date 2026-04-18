import React, { useState, useEffect } from 'react';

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

  const API_TRENES = 'http://localhost:3000/api/trenes';
  const API_EST = 'http://localhost:3000/api/estaciones';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const fetchTodo = async () => {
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
      console.error('Error cargando trenes:', e);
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
    setVelocidad('0');
    setEstado('STOPPED');
    setIdEstacionInicial('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) {
      alert('El nombre es obligatorio');
      return;
    }

    const v = Number(velocidad);
    if (Number.isNaN(v) || v < 0) {
      alert('Velocidad inválida');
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
          await fetchTodo();
          resetForm();
        } else {
          const err = (await res.json()) as { error?: string };
          alert(err.error || 'Error al actualizar');
        }
      } catch (err) {
        console.error(err);
        alert('No se pudo actualizar el tren (red o servidor). Revisá la consola.');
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
        await fetchTodo();
        resetForm();
      } else {
        const err = (await res.json()) as { error?: string; details?: string };
        alert(err.error || err.details || 'Error al crear');
      }
    } catch (err) {
      console.error(err);
      alert('No se pudo crear el tren.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar este tren? (no debe estar en marcha ni con ruta activa)')) return;
    try {
      const res = await fetch(`${API_TRENES}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string; detalle?: string };
        alert(err.error || err.detalle || 'No se pudo eliminar');
        return;
      }
      fetchTodo();
    } catch (e) {
      console.error(e);
    }
  };

  const iniciarEdicion = (t: TrenAdminRow) => {
    setEditItem(t);
    setNombre(t.Nombre);
    setVelocidad(String(t.VelocidadKmh));
    setEstado(t.Estado);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={styles.overlay}>
      <div className="modal-content" style={styles.modal}>
        <div style={styles.header}>
          <h2>Gestión de Trenes (Admin)</h2>
          <button type="button" onClick={onClose} style={styles.closeBtn}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Nombre del tren"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
          />
          <input
            placeholder="Velocidad (km/h)"
            type="number"
            min={0}
            value={velocidad}
            onChange={e => setVelocidad(e.target.value)}
            required
          />

          {editItem ? (
            <label style={styles.labelRow}>
              Estado:{' '}
              <select value={estado} onChange={e => setEstado(e.target.value)}>
                {ESTADOS.map(es => (
                  <option key={es} value={es}>
                    {es}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label style={styles.labelRow}>
              Estación inicial (opcional; si no elegís, se usa Montevideo si existe en la DB)
              <select
                value={idEstacionInicial === '' ? '' : String(idEstacionInicial)}
                onChange={e =>
                  setIdEstacionInicial(e.target.value === '' ? '' : Number(e.target.value))
                }
              >
                <option value="">(Por defecto Montevideo)</option>
                {estaciones.map(es => (
                  <option key={es.idEstacion} value={es.idEstacion}>
                    {es.NombreEstacion}
                  </option>
                ))}
              </select>
            </label>
          )}

          <button type="submit" style={styles.saveBtn}>
            {editItem ? 'Actualizar tren' : 'Crear tren'}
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
                  <th>Id</th>
                  <th>Nombre</th>
                  <th>Vel.</th>
                  <th>Estado</th>
                  <th>Ruta activa</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {trenes.map(t => (
                  <tr key={t.idTren}>
                    <td>{t.idTren}</td>
                    <td>{t.Nombre}</td>
                    <td>{t.VelocidadKmh}</td>
                    <td>{t.Estado}</td>
                    <td style={styles.cellSmall}>{t.rutaActiva?.NombreRuta ?? '—'}</td>
                    <td>
                      <button type="button" onClick={() => iniciarEdicion(t)}>
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(t.idTren)}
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
