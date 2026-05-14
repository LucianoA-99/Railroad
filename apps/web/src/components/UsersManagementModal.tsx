import React, { useState, useEffect } from 'react';
import { ConfirmDialog } from './ConfirmDialog';
import { FormFeedbackBanner } from './FormFeedbackBanner';
import { isValidEmail, passwordMeetsComplexityRules, PASSWORD_COMPLEXITY_HINT } from '../utils/validation';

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
      console.error('Error loading users:', error);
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
      setFeedback({ variant: 'error', text: 'Name is required.' });
      return;
    }
    if (!isValidEmail(emailTrim)) {
      setFeedback({ variant: 'error', text: 'Enter a valid email address.' });
      return;
    }
    if (!editUser && !passwordMeetsComplexityRules(formData.password)) {
      setFeedback({ variant: 'error', text: PASSWORD_COMPLEXITY_HINT });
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
        setFeedback({ variant: 'success', text: editUser ? 'User updated.' : 'User created.' });
        fetchUsuarios();
      } else {
        const err = (await res.json()) as { error?: string };
        setFeedback({ variant: 'error', text: err.error || 'Operation failed' });
      }
    } catch (error) {
      console.error('Error saving user:', error);
      setFeedback({ variant: 'error', text: 'Could not save. Check the network or that the API is running.' });
    }
  };

  const confirmDeactivateUser = async () => {
    if (deleteConfirmId == null) return;
    const id = deleteConfirmId;
    setDeleteConfirmId(null);
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE', headers });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setFeedback({ variant: 'error', text: err.error || 'Could not deactivate user.' });
        return;
      }
      setFeedback({ variant: 'success', text: 'User deactivated.' });
      fetchUsuarios();
    } catch (error) {
      console.error('Error deactivating user:', error);
      setFeedback({ variant: 'error', text: 'Network error while deactivating the user.' });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <ConfirmDialog
        isOpen={deleteConfirmId !== null}
        title="Deactivate user"
        message="Deactivate this user? They cannot sign in until an administrator reactivates them."
        confirmLabel="Deactivate"
        cancelLabel="Cancel"
        danger
        onCancel={() => setDeleteConfirmId(null)}
        onConfirm={() => void confirmDeactivateUser()}
        data-testid="modal-users-confirm-delete"
      />
      <div className="modal-overlay" style={styles.overlay} data-testid="modal-users-overlay">
        <div className="modal-content" style={styles.modal} data-testid="modal-users">
          <div style={styles.header}>
            <h2>Users (Admin)</h2>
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
              placeholder="Name"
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
              <option value={1}>Administrator</option>
              <option value={2}>Observer</option>
            </select>
            <button type="submit" style={styles.saveBtn} data-testid="modal-users-submit">
              {editUser ? 'Update user' : 'Create user'}
            </button>
            {editUser && (
              <button type="button" onClick={() => setEditUser(null)} data-testid="modal-users-cancel-edit">
                Cancel edit
              </button>
            )}
          </form>

          <div style={styles.listContainer} data-testid="modal-users-list">
            {loading ? <p data-testid="modal-users-loading">Loading...</p> : (
              <table style={styles.table} data-testid="modal-users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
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
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(u.idUsuarios)}
                          style={styles.deleteBtn}
                          data-testid={`modal-users-btn-delete-${u.idUsuarios}`}
                        >
                          Deactivate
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
