'use client';
import Link from 'next/link';
import styles from './trabajador.module.css';

const MOCK_PROPUESTAS = [
  { id: 1, trabajo: 'Pintar fachada de 2 pisos', estado: 'Enviada', monto: '$180' },
  { id: 2, trabajo: 'Arreglo de cortocircuito', estado: 'Aceptada', monto: '$45' }
];

const MOCK_RECOMENDADOS = [
  { id: 10, titulo: 'Necesito plomero urgente para fuga', empleador: 'Mario V.', presupuesto: '$60', tiempo: 'Hace 2 horas' },
  { id: 11, titulo: 'Carpintero para armario a medida', empleador: 'Lucía G.', presupuesto: '$300', tiempo: 'Hace 5 horas' }
];

export default function DashboardTrabajador() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Mi Panel - Trabajador</h1>
          <Link href="/explorar" className="btn-primary">
            Buscar Nuevos Trabajos
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <h2>Mis Propuestas Recientes</h2>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Trabajo</th>
                  <th>Monto Ofrecido</th>
                  <th>Estado</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_PROPUESTAS.map(p => (
                  <tr key={p.id}>
                    <td><strong>{p.trabajo}</strong></td>
                    <td>{p.monto}</td>
                    <td>
                      <span className={`${styles.badge} ${p.estado === 'Aceptada' ? styles.badgeSuccess : styles.badgePending}`}>
                        {p.estado}
                      </span>
                    </td>
                    <td>
                      <button className={styles.linkBtn}>Ver Detalle</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Trabajos Recomendados para Ti</h2>
          <div className={styles.grid}>
            {MOCK_RECOMENDADOS.map(t => (
              <div key={t.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3>{t.titulo}</h3>
                  <span className={styles.price}>{t.presupuesto}</span>
                </div>
                <div className={styles.cardBody}>
                  <p>👤 {t.empleador}</p>
                  <p>⏱️ {t.tiempo}</p>
                </div>
                <button className={styles.actionBtn}>Enviar Propuesta</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
