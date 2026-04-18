import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Encuentra al <span>Experto Ideal</span> para cualquier tarea
          </h1>
          <p className={styles.subtitle}>
            Conectamos a profesionales técnicos calificados con personas y empresas que los necesitan. Rápido, seguro y sin complicaciones.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/explorar" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Buscar un Profesional
            </Link>
            <Link href="/ofrecer" className={styles.btnOutline}>
              Quiero Ofrecer Servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className={styles.categories}>
        <h2 className={styles.sectionTitle}>Servicios más buscados</h2>
        <div className={styles.grid}>
          {[
            { cat: 'Electricidad', icon: '⚡' },
            { cat: 'Plomería', icon: '🚰' },
            { cat: 'Carpintería', icon: '🪚' },
            { cat: 'Pintura', icon: '🎨' },
            { cat: 'Aseo General', icon: '🧹' },
            { cat: 'Jardinería', icon: '🌿' }
          ].map((item, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardIcon}>{item.icon}</div>
              <h3>{item.cat}</h3>
              <p>Expertos disponibles cerca de ti listos para ayudar.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
