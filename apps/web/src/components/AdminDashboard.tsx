import React, { useState } from 'react';
import { UsersManagementModal } from './UsersManagementModal';
import { EstacionesManagementModal } from './EstacionesManagementModal';
import { RutasManagementModal } from './RutasManagementModal';
import { TrenesManagementModal } from './TrenesManagementModal';
import { EventosManagementModal } from './EventosManagementModal';

export const AdminDashboard: React.FC = () => {
  const [isUsersModalOpen, setIsUsersModalOpen] = useState(false);
  const [isEstacionesModalOpen, setIsEstacionesModalOpen] = useState(false);
  const [isRutasModalOpen, setIsRutasModalOpen] = useState(false);
  const [isTrenesModalOpen, setIsTrenesModalOpen] = useState(false);
  const [isEventosModalOpen, setIsEventosModalOpen] = useState(false);

  return (
    <div style={styles.container} data-testid="admin-dashboard">
      <header style={styles.header}>
        <h1>Panel de Control Ferroviario</h1>
        <div style={styles.nav} data-testid="admin-nav">
          <button
            onClick={() => setIsUsersModalOpen(true)}
            style={styles.userBtn}
            type="button"
            data-testid="admin-open-users"
          >
            👤 Gestionar Usuarios
          </button>
          <button
            onClick={() => setIsEstacionesModalOpen(true)}
            style={styles.stationBtn}
            type="button"
            data-testid="admin-open-estaciones"
          >
            🏠 Gestionar Estaciones
          </button>
          <button
            onClick={() => setIsRutasModalOpen(true)}
            style={styles.routeBtn}
            type="button"
            data-testid="admin-open-rutas"
          >
            🗺️ Gestionar Rutas
          </button>
          <button
            onClick={() => setIsTrenesModalOpen(true)}
            style={styles.trainBtn}
            type="button"
            data-testid="admin-open-trenes"
          >
            🚆 Gestionar Trenes
          </button>
          <button
            onClick={() => setIsEventosModalOpen(true)}
            style={styles.eventBtn}
            type="button"
            data-testid="admin-open-eventos"
          >
            ⚠️ Gestionar Eventos
          </button>
        </div>
      </header>

      <main style={styles.main} data-testid="admin-main">
        <h2>Estado de la Flota</h2>
        <p>Selecciona una opción del menú superior para administrar el sistema.</p>
      </main>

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
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { padding: '20px', fontFamily: 'sans-serif' },
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderBottom: '2px solid #333',
    paddingBottom: '10px'
  },
  nav: { display: 'flex', gap: '15px' },
  userBtn: { padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  stationBtn: { padding: '10px 15px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  routeBtn: { padding: '10px 15px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  trainBtn: { padding: '10px 15px', backgroundColor: '#e67e22', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  eventBtn: { padding: '10px 15px', backgroundColor: '#c0392b', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  main: { marginTop: '20px' }
};