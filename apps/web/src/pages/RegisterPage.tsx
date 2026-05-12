import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { emailEsValido, validarPasswordComplejidad, MENSAJE_REQUISITOS_CONTRASEÑA } from '../utils/validation';

export const RegisterPage: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const nombreTrim = nombre.trim();
    const emailTrim = email.trim();
    if (!nombreTrim) {
      setError('El nombre es obligatorio.');
      setLoading(false);
      return;
    }
    if (!emailEsValido(emailTrim)) {
      setError('Ingresá un correo electrónico válido.');
      setLoading(false);
      return;
    }
    if (!validarPasswordComplejidad(password)) {
      setError(MENSAJE_REQUISITOS_CONTRASEÑA);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/usuarios/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombreTrim, email: emailTrim, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Registro exitoso. Podés iniciar sesión con tu correo y contraseña.');
      } else {
        setError(data.error || 'Error al registrar usuario');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container} data-testid="register-page">
      <div style={styles.card} data-testid="register-card">
        <h1 style={styles.title}>Registro Railroad</h1>
        <form onSubmit={handleRegister} style={styles.form} data-testid="register-form">
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value);
              setError('');
              setSuccess('');
            }}
            style={styles.input}
            required
            data-testid="register-input-nombre"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
              setSuccess('');
            }}
            style={styles.input}
            required
            data-testid="register-input-email"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
              setSuccess('');
            }}
            style={styles.input}
            required
            data-testid="register-input-password"
          />
          {success && (
            <p style={styles.success} data-testid="register-success">
              {success}
            </p>
          )}
          {error && (
            <p style={styles.error} data-testid="register-error">
              {error}
            </p>
          )}
          <button type="submit" style={styles.button} disabled={loading} data-testid="register-submit">
            {loading ? 'Procesando...' : 'Registrarse'}
          </button>
          {success && (
            <button
              type="button"
              onClick={() => navigate('/login')}
              style={{ ...styles.button, backgroundColor: '#2c3e50' }}
              data-testid="register-go-login-after-success"
            >
              Ir a iniciar sesión
            </button>
          )}
        </form>
        {!success && (
          <button onClick={() => navigate('/login')} style={styles.link} type="button" data-testid="register-go-login">
            ¿Ya tienes cuenta? Inicia sesión
          </button>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5', fontFamily: 'Arial' },
  card: { padding: '40px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', width: '350px' },
  title: { marginBottom: '25px', color: '#1a1a1a' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem' },
  button: { padding: '12px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  error: { color: '#e74c3c', fontSize: '0.9rem' },
  success: { color: '#2e7d32', fontSize: '0.9rem', textAlign: 'left' as const },
  link: { marginTop: '15px', background: 'none', border: 'none', color: '#3498db', cursor: 'pointer', textDecoration: 'underline' }
};
