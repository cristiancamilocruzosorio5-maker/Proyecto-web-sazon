import RecetaTarjeta from '../RecetaTarjeta/RecetaTarjeta';
import styles from './RecetaGaleria.module.css';

export default function RecetaGaleria({ recetas, isLoading, error, empty }) {
  if (isLoading) {
    return (
      <p className={styles.estado} role="status">
        Cargando recetas...
      </p>
    );
  }

  if (error) {
    return (
      <p className={styles.error} role="alert">
        {error}
      </p>
    );
  }

  if (empty) {
    return (
      <p className={styles.vacio} role="alert">
        No se encontraron recetas para mostrar.
      </p>
    );
  }

  return (
    <section className={styles.galeria} aria-label="Galería de recetas">
      {recetas.map((receta, index) => (
        <RecetaTarjeta
          key={receta.id ?? receta._id ?? `${receta.titulo}-${index}`}
          receta={receta}
        />
      ))}
    </section>
  );
}