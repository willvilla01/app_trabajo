'use client';
import { useState } from 'react';
import styles from './explorar.module.css';

const EXPERTOS_MOCK = [
  { id: 1, nombre: 'Carlos Rodríguez', profesion: 'Electricista', rating: 4.8, precio: '$25/hr', categoria: 'Electricidad' },
  { id: 2, nombre: 'Ana López', profesion: 'Plomera General', rating: 4.9, precio: '$30/hr', categoria: 'Plomería' },
  { id: 3, nombre: 'Miguel Sánchez', profesion: 'Carpintero Ebanista', rating: 4.7, precio: '$35/hr', categoria: 'Carpintería' },
  { id: 4, nombre: 'Sofía Martínez', profesion: 'Limpieza y Aseo', rating: 4.9, precio: '$15/hr', categoria: 'Aseo General' },
  { id: 5, nombre: 'Javier Gómez', profesion: 'Pintor de Interiores', rating: 4.6, precio: '$20/hr', categoria: 'Pintura' },
  { id: 6, nombre: 'Laura Herrera', profesion: 'Electricista Industrial', rating: 5.0, precio: '$40/hr', categoria: 'Electricidad' },
];

const CATEGORIAS = ['Todas', 'Electricidad', 'Plomería', 'Carpintería', 'Pintura', 'Aseo General', 'Jardinería'];

export default function Explorar() {
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  const expertosFiltrados = EXPERTOS_MOCK.filter(exp => {
    const coincideTexto = exp.profesion.toLowerCase().includes(busqueda.toLowerCase()) || 
                          exp.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCat = categoriaActiva === 'Todas' || exp.categoria === categoriaActiva;
    return coincideTexto && coincideCat;
  });

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Explorar Expertos</h1>
        <p className={styles.subtitle}>Encuentra al profesional técnico perfecto para tu necesidad.</p>
        
        <div className={styles.searchBar}>
          <input 
            type="text" 
            placeholder="Buscar profesión o nombre..." 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button className="btn-primary">Buscar</button>
        </div>
      </header>

      <section className={styles.mainContent}>
        <aside className={styles.filters}>
          <h3>Categorías</h3>
          <ul>
            {CATEGORIAS.map(cat => (
              <li key={cat}>
                <button 
                  className={`${styles.filterBtn} ${categoriaActiva === cat ? styles.activeFilter : ''}`}
                  onClick={() => setCategoriaActiva(cat)}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.grid}>
          {expertosFiltrados.length > 0 ? (
             expertosFiltrados.map(exp => (
              <div key={exp.id} className={styles.card}>
                <div className={styles.avatar}></div>
                <div className={styles.info}>
                  <h3 className={styles.name}>{exp.nombre}</h3>
                  <p className={styles.profesion}>{exp.profesion}</p>
                  <div className={styles.stats}>
                    <span className={styles.rating}>⭐ {exp.rating}</span>
                    <span className={styles.price}>{exp.precio}</span>
                  </div>
                </div>
                <button className={styles.contactBtn}>Contactar</button>
              </div>
            ))
          ) : (
            <div className={styles.noResults}>
              <p>No se encontraron expertos con esos criterios.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
