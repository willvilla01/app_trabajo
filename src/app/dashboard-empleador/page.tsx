'use client';
import { useState } from 'react';
import styles from './empleador.module.css';

const MOCK_TRABAJOS = [
  { id: 1, titulo: 'Reparación de tubería baño', estado: 'Abierto', propuestas: 3 },
  { id: 2, titulo: 'Instalación de lámparas LED', estado: 'Asignado', propuestas: 5 }
];

export default function DashboardEmpleador() {
  const [mostrarForm, setMostrarForm] = useState(false);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Mi Panel - Empleador</h1>
          <button className="btn-primary" onClick={() => setMostrarForm(!mostrarForm)}>
            {mostrarForm ? 'Cancelar' : '+ Publicar Trabajo'}
          </button>
        </div>
      </header>

      <main className={styles.main}>
        {mostrarForm && (
          <section className={styles.formSection}>
            <h2>Nuevo Requerimiento</h2>
            <form className={styles.form}>
              <div className={styles.formGroup}>
                <label>Título del trabajo</label>
                <input type="text" placeholder="Ej: Pintar fachada de 2 pisos" />
              </div>
              <div className={styles.formGroup}>
                <label>Descripción detallada</label>
                <textarea rows={4} placeholder="Describe qué necesitas exactamente..."></textarea>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Categoría</label>
                  <select>
                    <option>Pintura</option>
                    <option>Plomería</option>
                    <option>Electricidad</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Presupuesto Estimado ($)</label>
                  <input type="number" placeholder="Ej: 150" />
                </div>
              </div>
              <button type="button" className="btn-primary" onClick={() => setMostrarForm(false)}>Publicar Ahora</button>
            </form>
          </section>
        )}

        <section className={styles.listSection}>
          <h2>Mis Trabajos Publicados</h2>
          <div className={styles.grid}>
            {MOCK_TRABAJOS.map(t => (
              <div key={t.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3>{t.titulo}</h3>
                  <span className={`${styles.badge} ${t.estado === 'Abierto' ? styles.badgeOpen : styles.badgeClosed}`}>
                    {t.estado}
                  </span>
                </div>
                <p>Propuestas recibidas: <strong>{t.propuestas}</strong></p>
                <button className={styles.actionBtn}>Ver Propuestas</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
