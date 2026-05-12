import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersManagementModal } from './UsersManagementModal';
import { EstacionesManagementModal } from './EstacionesManagementModal';
import { RutasManagementModal } from './RutasManagementModal';
import { TrenesManagementModal } from './TrenesManagementModal';
import { EventosManagementModal } from './EventosManagementModal';
import { DespacharTrenModal } from './DespacharTrenModal';
import { FormFeedbackBanner } from './FormFeedbackBanner';

export const ControlPanel: React.FC = () => {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = userData.rol === 'Admin';
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [isUsersModalOpen, setIsUsersModalOpen] = useState(false);
  const [isEstacionesModalOpen, setIsEstacionesModalOpen] = useState(false);
  const [isRutasModalOpen, setIsRutasModalOpen] = useState(false);
  const [isTrenesModalOpen, setIsTrenesModalOpen] = useState(false);
  const [isEventosModalOpen, setIsEventosModalOpen] = useState(false);
  const [isDespacharModalOpen, setIsDespacharModalOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const callApi = async (endpoint: string, method: string, body?: any) => {
    setLoading(true);
    setApiMessage(null);
    try {
      const base =
        endpoint.startsWith('/trenes') || endpoint.startsWith('/simulacion')
          ? 'http://localhost:3000'
          : 'http://localhost:3000/api';
      const response = await fetch(`${base}${endpoint}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': userData.rol // Requerido por el middleware de la API
        },
        body: body ? JSON.stringify(body) : undefined
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Error en la acción');
      setApiMessage({ variant: 'success', text: data.message || 'Operación exitosa' });
    } catch (err: any) {
      setApiMessage({ variant: 'error', text: err.message || 'Error en la acción' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay} data-testid="control-panel">
      <div style={styles.header}>
        <span style={styles.userInfo} data-testid="control-user-summary">
          👤 {userData.nombre} ({userData.rol})
        </span>
        <button onClick={handleLogout} style={styles.logoutBtn} type="button" data-testid="control-logout">
          Cerrar Sesión
        </button>
      </div>

      {apiMessage && (
        <FormFeedbackBanner
          variant={apiMessage.variant}
          message={apiMessage.text}
          onDismiss={() => setApiMessage(null)}
          data-testid="control-api-feedback"
        />
      )}

      {isAdmin && (
        <div style={styles.adminSection} data-testid="control-admin-section">
          <h3 style={styles.sectionTitle}>Gestión de Flota (Admin)</h3>
          
          <div style={styles.buttonGrid}>
            <button
              onClick={() => setIsUsersModalOpen(true)}
              style={styles.abmBtn}
              type="button"
              data-testid="control-open-users"
            >
              👥 Usuarios
            </button>
            <button
              onClick={() => setIsTrenesModalOpen(true)}
              style={styles.abmBtn}
              type="button"
              data-testid="control-open-trenes"
            >
              🚆 Trenes
            </button>
            <button
              onClick={() => setIsRutasModalOpen(true)}
              style={styles.abmBtn}
              type="button"
              data-testid="control-open-rutas"
            >
              🗺️ Rutas
            </button>
            <button
              onClick={() => setIsEstacionesModalOpen(true)}
              style={styles.abmBtn}
              type="button"
              data-testid="control-open-estaciones"
            >
              🏠 Estaciones
            </button>
            <button
              onClick={() => setIsEventosModalOpen(true)}
              style={styles.abmBtn}
              type="button"
              data-testid="control-open-eventos"
            >
              ⚠️ Eventos
            </button>
          </div>

          <hr style={styles.divider} />

          <div style={styles.simulationControls} data-testid="control-simulation">
            <button
              onClick={() => setIsDespacharModalOpen(true)}
              style={styles.dispatchBtn}
              disabled={loading}
              type="button"
              data-testid="control-despachar"
            >
              🚀 Despachar tren…
            </button>
            
            <div style={styles.row}>
              <button
                onClick={() => callApi('/trenes/pausar', 'POST')}
                style={styles.pauseBtn}
                type="button"
                data-testid="control-pausar-simulacion"
              >
                ⏸️ Pausar Todo
              </button>
              <button
                onClick={() => callApi('/trenes/reanudar', 'POST')}
                style={styles.resumeBtn}
                type="button"
                data-testid="control-reanudar-simulacion"
              >
                ▶️ Reanudar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Gestión de Usuarios */}
      <UsersManagementModal 
        isOpen={isUsersModalOpen} 
        onClose={() => setIsUsersModalOpen(false)} 
      />
      <EstacionesManagementModal
        isOpen={isEstacionesModalOpen}
        onClose={() => setIsEstacionesModalOpen(false)}
      />
      <RutasManagementModal
        isOpen={isRutasModalOpen}
        onClose={() => setIsRutasModalOpen(false)}
      />
      <TrenesManagementModal
        isOpen={isTrenesModalOpen}
        onClose={() => setIsTrenesModalOpen(false)}
      />
      <EventosManagementModal
        isOpen={isEventosModalOpen}
        onClose={() => setIsEventosModalOpen(false)}
      />
      <DespacharTrenModal
        isOpen={isDespacharModalOpen}
        onClose={() => setIsDespacharModalOpen(false)}
        userRole={userData.rol}
      />
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  overlay: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    zIndex: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
    width: '300px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  userInfo: { fontSize: '0.9rem', fontWeight: 'bold', color: '#2c3e50' },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.8rem'
  },
  adminSection: { marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '10px' },
  sectionTitle: { margin: '0 0 10px 0', fontSize: '1rem', color: '#34495e', borderBottom: '2px solid #3498db', paddingBottom: '5px' },
  buttonGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' },
  abmBtn: {
    padding: '8px',
    fontSize: '0.85rem',
    backgroundColor: '#ecf0f1',
    border: '1px solid #bdc3c7',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'left'
  },
  divider: { margin: '15px 0', border: 'none', borderTop: '1px solid #eee' },
  simulationControls: { display: 'flex', flexDirection: 'column', gap: '10px' },
  dispatchBtn: {
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    padding: '10px',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  row: { display: 'flex', gap: '10px' },
  pauseBtn: {
    flex: 1,
    backgroundColor: '#f39c12',
    color: 'white',
    border: 'none',
    padding: '8px',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  resumeBtn: {
    flex: 1,
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '8px',
    borderRadius: '6px',
    cursor: 'pointer'
  }
};