import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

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
    if (!email) {
      alert('Ingresa tu email para resetear la contraseña.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/usuarios/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok) {
        // Mostramos la nueva contraseña (en un caso real se enviaría por email)
        alert(`¡Éxito! Tu nueva contraseña permanente es: ${data.nuevaPassword}`);
      } else {
        alert(data.error || 'Usuario no encontrado');
      }
    } catch (err) {
      alert('Error de conexión');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Railroad Login</h1>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Cargando...' : 'Ingresar'}
          </button>
        </form>
        <button onClick={handleForgotPassword} style={styles.link}>
          ¿Olvidaste tu contraseña?
        </button>
        <button onClick={() => navigate('/register')} style={{ ...styles.link, color: '#27ae60' }}>
          ¿No tienes cuenta? Regístrate
        </button>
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
  button: { padding: '12px', backgroundColor: '#2c3e50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  error: { color: '#e74c3c', fontSize: '0.9rem' },
  link: { marginTop: '15px', background: 'none', border: 'none', color: '#3498db', cursor: 'pointer', textDecoration: 'underline' }
};