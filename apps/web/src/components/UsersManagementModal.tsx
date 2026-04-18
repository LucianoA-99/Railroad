import React, { useState, useEffect } from 'react';

interface Usuario {
  idUsuarios: number;
  nombre: string;
  email: string;
  idRol: number;
  activo: boolean;
  roles?: { idRoles: number; NombreRol: string };
}

interface UsersManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UsersManagementModal: React.FC<UsersManagementModalProps> = ({ isOpen, onClose }) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(false);
  const [editUser, setEditUser] = useState<Usuario | null>(null);
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '', idRol: 2 });

  const API_BASE = 'http://localhost:3000/api/usuarios';
  const headers = {
    'Content-Type': 'application/json',
    'x-user-role': 'Admin'
  };

  const fetchUsuarios = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE, { headers });
      const data = (await res.json()) as Usuario[];
      setUsuarios(data);
    } catch (error) {
      console.error("Error cargando usuarios:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchUsuarios();
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editUser ? 'PATCH' : 'POST';
    const url = editUser ? `${API_BASE}/${editUser.idUsuarios}` : API_BASE;

    try {
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(editUser ? { ...formData, activo: true } : formData)
      });

      if (res.ok) {
        setEditUser(null);
        setFormData({ nombre: '', email: '', password: '', idRol: 2 });
        fetchUsuarios();
      } else {
        const err = (await res.json()) as { error?: string };
        alert(err.error || "Error en la operación");
      }
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Estás seguro de desactivar este usuario?")) return;
    try {
      await fetch(`${API_BASE}/${id}`, { method: 'DELETE', headers });
      fetchUsuarios();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={styles.overlay}>
      <div className="modal-content" style={styles.modal}>
        <div style={styles.header}>
          <h2>Gestión de Usuarios (Admin)</h2>
          <button onClick={onClose} style={styles.closeBtn}>&times;</button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input 
            placeholder="Nombre" 
            value={formData.nombre} 
            onChange={(e) => setFormData({...formData, nombre: e.target.value})}
            required 
          />
          <input 
            placeholder="Email" 
            type="email" 
            value={formData.email} 
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
          />
          {!editUser && (
            <input 
              placeholder="Password" 
              type="password" 
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required 
            />
          )}
          <select 
            value={formData.idRol} 
            onChange={(e) => setFormData({...formData, idRol: Number(e.target.value)})}
          >
            <option value={1}>Administrador</option>
            <option value={2}>Observador</option>
          </select>
          <button type="submit" style={styles.saveBtn}>
            {editUser ? 'Actualizar Usuario' : 'Crear Usuario'}
          </button>
          {editUser && <button type="button" onClick={() => setEditUser(null)}>Cancelar Edición</button>}
        </form>

        <div style={styles.listContainer}>
          {loading ? <p>Cargando...</p> : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map(u => (
                  <tr key={u.idUsuarios}>
                    <td>{u.nombre}</td>
                    <td>{u.email}</td>
                    <td>{u.roles?.NombreRol}</td>
                    <td>
                      <button onClick={() => {
                        setEditUser(u);
                        setFormData({ nombre: u.nombre, email: u.email, password: '', idRol: u.idRol });
                      }}>Editar</button>
                      <button onClick={() => handleDelete(u.idUsuarios)} style={styles.deleteBtn}>Eliminar</button>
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
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modal: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', width: '80%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', marginBottom: '15px' },
  closeBtn: { background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', padding: '15px', background: '#f9f9f9', borderRadius: '5px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  saveBtn: { backgroundColor: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' },
  deleteBtn: { backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }
};