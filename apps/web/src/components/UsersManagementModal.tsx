import React, { useState, useEffect } from 'react';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';
import { emailEsValido, validarPasswordComplejidad, MENSAJE_REQUISITOS_CONTRASEÑA } from '../utils/validation';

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
  const [feedback, setFeedback] = useState<{ variant: 'error' | 'success'; text: string } | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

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
    if (isOpen) {
      setFeedback(null);
      setDeleteConfirmId(null);
      fetchUsuarios();
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const nombreTrim = formData.nombre.trim();
    const emailTrim = formData.email.trim();
    if (!nombreTrim) {
      setFeedback({ variant: 'error', text: 'El nombre es obligatorio.' });
      return;
    }
    if (!emailEsValido(emailTrim)) {
      setFeedback({ variant: 'error', text: 'Ingresá un correo electrónico válido.' });
      return;
    }
    if (!editUser && !validarPasswordComplejidad(formData.password)) {
      setFeedback({ variant: 'error', text: MENSAJE_REQUISITOS_CONTRASEÑA });
      return;
    }

    const method = editUser ? 'PATCH' : 'POST';
    const url = editUser ? `${API_BASE}/${editUser.idUsuarios}` : API_BASE;

    try {
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(
          editUser
            ? { nombre: nombreTrim, email: emailTrim, idRol: formData.idRol, activo: true }
            : { nombre: nombreTrim, email: emailTrim, password: formData.password, idRol: formData.idRol }
        )
      });

      if (res.ok) {
        setEditUser(null);
        setFormData({ nombre: '', email: '', password: '', idRol: 2 });
        setFeedback({ variant: 'success', text: editUser ? 'Usuario actualizado.' : 'Usuario creado.' });
        fetchUsuarios();
      } else {
        const err = (await res.json()) as { error?: string };
        setFeedback({ variant: 'error', text: err.error || 'Error en la operación' });
      }
    } catch (error) {
      console.error("Error al guardar:", error);
      setFeedback({ variant: 'error', text: 'No se pudo guardar. Revisá la red o que la API esté en marcha.' });
    }
  };

  const ejecutarDelete = async () => {
    if (deleteConfirmId == null) return;
    const id = deleteConfirmId;
    setDeleteConfirmId(null);
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setFeedback({ variant: 'error', text: err.error || 'No se pudo desactivar el usuario.' });
        return;
      }
      setFeedback({ variant: 'success', text: 'Usuario desactivado correctamente.' });
      fetchUsuarios();
    } catch (error) {
      console.error("Error al eliminar:", error);
      setFeedback({ variant: 'error', text: 'Error de red al desactivar el usuario.' });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={deleteConfirmId !== null}
        title="Desactivar usuario"
        message="¿Seguro que querés desactivar este usuario? No podrá iniciar sesión hasta que un administrador lo reactive."
        confirmLabel="Desactivar"
        cancelLabel="Cancelar"
        danger
        onCancel={() => setDeleteConfirmId(null)}
        onConfirm={() => void ejecutarDelete()}
        data-testid="modal-users-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-users-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-users">
          <div style={styles.header}>
            <h2>Gestión de Usuarios (Admin)</h2>
            <button onClick={onClose} style={styles.closeBtn} type="button" data-testid="modal-users-close">
              &times;
            </button>
          </div>

          {feedback && (
            <FormFeedbackBanner
              variant={feedback.variant}
              message={feedback.text}
              onDismiss={() => setFeedback(null)}
              data-testid="modal-users-feedback"
            />
          )}

          <form onSubmit={handleSubmit} style={styles.form} data-testid="modal-users-form">
            <input
              placeholder="Nombre"
              value={formData.nombre}
              onChange={(e) => {
                setFormData({ ...formData, nombre: e.target.value });
                setFeedback(null);
              }}
              required
              data-testid="modal-users-input-nombre"
            />
            <input
              placeholder="Email"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setFeedback(null);
              }}
              required
              data-testid="modal-users-input-email"
            />
            {!editUser && (
              <input
                placeholder="Password"
                type="password"
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  setFeedback(null);
                }}
                required
                data-testid="modal-users-input-password"
              />
            )}
            <select
              value={formData.idRol}
              onChange={(e) => setFormData({ ...formData, idRol: Number(e.target.value) })}
              data-testid="modal-users-select-rol"
            >
              <option value={1}>Administrador</option>
              <option value={2}>Observador</option>
            </select>
            <button type="submit" style={styles.saveBtn} data-testid="modal-users-submit">
              {editUser ? 'Actualizar Usuario' : 'Crear Usuario'}
            </button>
            {editUser && (
              <button type="button" onClick={() => setEditUser(null)} data-testid="modal-users-cancel-edit">
                Cancelar Edición
              </button>
            )}
          </form>

          <div style={styles.listContainer} data-testid="modal-users-list">
            {loading ? <p data-testid="modal-users-loading">Cargando...</p> : (
              <table style={styles.table} data-testid="modal-users-table">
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
                    <tr key={u.idUsuarios} data-testid={`modal-users-row-${u.idUsuarios}`}>
                      <td>{u.nombre}</td>
                      <td>{u.email}</td>
                      <td>{u.roles?.NombreRol}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => {
                            setEditUser(u);
                            setFormData({ nombre: u.nombre, email: u.email, password: '', idRol: u.idRol });
                            setFeedback(null);
                          }}
                          data-testid={`modal-users-btn-edit-${u.idUsuarios}`}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(u.idUsuarios)}
                          style={styles.deleteBtn}
                          data-testid={`modal-users-btn-delete-${u.idUsuarios}`}
                        >
                          Desactivar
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
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100 },
  modal: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', width: '80%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', marginBottom: '15px' },
  closeBtn: { background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', padding: '15px', background: '#f9f9f9', borderRadius: '5px' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  saveBtn: { backgroundColor: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' },
  deleteBtn: { backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' },
  listContainer: { marginTop: '8px' }
};
