import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { emailEsValido } from '../utils/validation';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [nuevaContraseñaMostrada, setNuevaContraseñaMostrada] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNuevaContraseñaMostrada(null);

    try {
      const response = await fetch('http://localhost:3000/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Guardamos los datos básicos del usuario
        localStorage.setItem('user', JSON.stringify(data));
        // Navegamos al mapa
        navigate('/mapa');
      } else {
        setError(data.error || 'Credenciales incorrectas');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const emailTrim = email.trim();
    if (!emailTrim) {
      setError('Ingresá tu correo para restablecer la contraseña.');
      return;
    }
    if (!emailEsValido(emailTrim)) {
      setError('Ingresá un correo electrónico válido.');
      return;
    }

    setError('');
    setNuevaContraseñaMostrada(null);
    try {
      const response = await fetch('http://localhost:3000/api/usuarios/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailTrim }),
      });

      const data = await response.json();
      if (response.ok && typeof data.nuevaPassword === 'string') {
        setNuevaContraseñaMostrada(data.nuevaPassword);
      } else {
        setError(data.error || 'No se pudo restablecer la contraseña.');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <div style={styles.container} data-testid="login-page">
      <div style={styles.card} data-testid="login-card">
        <h1 style={styles.title}>Railroad Login</h1>
        <form onSubmit={handleLogin} style={styles.form} data-testid="login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
              setNuevaContraseñaMostrada(null);
            }}
            style={styles.input}
            required
            data-testid="login-input-email"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
              setNuevaContraseñaMostrada(null);
            }}
            style={styles.input}
            required
            data-testid="login-input-password"
          />
          {error && <p style={styles.error} data-testid="login-error">{error}</p>}
          <button type="submit" style={styles.button} disabled={loading} data-testid="login-submit">
            {loading ? 'Cargando...' : 'Ingresar'}
          </button>
        </form>
        <button onClick={handleForgotPassword} style={styles.link} type="button" data-testid="login-forgot-password">
          ¿Olvidaste tu contraseña?
        </button>
        <button onClick={() => navigate('/register')} style={{ ...styles.link, color: '#27ae60' }} type="button" data-testid="login-go-register">
          ¿No tienes cuenta? Regístrate
        </button>

        {nuevaContraseñaMostrada !== null && (
          <div
            style={styles.modalBackdrop}
            onClick={(e) => {
              if (e.target === e.currentTarget) setNuevaContraseñaMostrada(null);
            }}
            role="presentation"
          >
            <div
              style={styles.modalCard}
              role="dialog"
              aria-modal="true"
              aria-labelledby="login-reset-title"
              data-testid="login-reset-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 id="login-reset-title" style={styles.modalTitle}>
                Contraseña actualizada
              </h2>
              <p style={styles.modalText}>
                Guardala en un lugar seguro. Podés iniciar sesión con esta contraseña permanente hasta que la cambies.
              </p>
              <div style={styles.passwordBox}>
                <code data-testid="login-reset-password-value">{nuevaContraseñaMostrada}</code>
              </div>
              <button
                type="button"
                style={styles.modalPrimaryButton}
                onClick={() => setNuevaContraseñaMostrada(null)}
                data-testid="login-reset-close"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5', fontFamily: 'Arial' },
  card: { padding: '40px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', width: '350px', position: 'relative' },
  title: { marginBottom: '25px', color: '#1a1a1a' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem' },
  button: { padding: '12px', backgroundColor: '#2c3e50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  error: { color: '#e74c3c', fontSize: '0.9rem' },
  link: { marginTop: '15px', background: 'none', border: 'none', color: '#3498db', cursor: 'pointer', textDecoration: 'underline' },
  modalBackdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '16px',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '24px',
    maxWidth: '380px',
    width: '100%',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    textAlign: 'center' as const,
  },
  modalTitle: {
    margin: '0 0 12px',
    fontSize: '1.2rem',
    color: '#1a1a1a',
    fontWeight: 'bold',
  },
  modalText: {
    margin: '0 0 16px',
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: 1.45,
  },
  passwordBox: {
    padding: '12px',
    marginBottom: '18px',
    backgroundColor: '#f4f6f8',
    borderRadius: '6px',
    border: '1px solid #dfe3e8',
    wordBreak: 'break-all' as const,
  },
  modalPrimaryButton: {
    padding: '10px 20px',
    backgroundColor: '#2c3e50',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
  },
};