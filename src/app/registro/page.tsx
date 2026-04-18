'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './registro.module.css';

export default function Registro() {
  const router = useRouter();
  const [role, setRole] = useState<'empleador' | 'trabajador'>('empleador');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role })
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Ocurrió un error en el registro al conectar con BD');
      }

      // Redirigir al dashboard correspondiente
      if (role === 'empleador') {
        router.push('/dashboard-empleador');
      } else {
        router.push('/dashboard-trabajador');
      }
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Crear Cuenta</h1>
        <p className={styles.subtitle}>Únete a la mejor red de servicios</p>
        
        <div className={styles.roleSelector}>
          <button 
            type="button"
            className={`${styles.roleBtn} ${role === 'empleador' ? styles.activeRole : ''}`}
            onClick={() => setRole('empleador')}
          >
            🏢 Soy Empleador<br/><span>Busco expertos</span>
          </button>
          <button 
            type="button"
            className={`${styles.roleBtn} ${role === 'trabajador' ? styles.activeRole : ''}`}
            onClick={() => setRole('trabajador')}
          >
            🔧 Soy Trabajador<br/><span>Ofrezco servicios</span>
          </button>
        </div>

        {errorMsg && <div style={{color: 'var(--error)', marginBottom: '1rem', textAlign: 'center', fontWeight: 'bold'}}>{errorMsg}</div>}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Nombre Completo</label>
            <input 
              type="text" 
              id="name" 
              placeholder="Juan Pérez" 
              required 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              placeholder="tu@correo.com" 
              required 
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Contraseña</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Mínimo 8 caracteres" 
              required 
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1rem', padding: '14px' }}>
            {loading ? 'Procesando API...' : `Registrarse como ${role === 'empleador' ? 'Empleador' : 'Trabajador'}`}
          </button>
        </form>
        
        <div className={styles.footer}>
          <p>¿Ya tienes cuenta? <Link href="/login" className={styles.link}>Inicia Sesión</Link></p>
        </div>
      </div>
    </div>
  );
}
