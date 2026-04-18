import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <Link href="/">ServiConnect</Link>
      </div>
      <div className={styles.links}>
        <Link href="/explorar">Explorar Servicios</Link>
        <Link href="/como-funciona">Cómo funciona</Link>
      </div>
      <div className={styles.auth}>
        <Link href="/login" className={styles.btnSecondary}>Iniciar Sesión</Link>
        <Link href="/registro" className="btn-primary">Regístrate</Link>
      </div>
    </nav>
  );
}
