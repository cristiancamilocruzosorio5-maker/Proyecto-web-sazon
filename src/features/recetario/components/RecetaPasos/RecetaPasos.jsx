import usePasosReceta from '@/features/recetario/hooks/usePasosReceta'
import styles from '@/features/recetario/components/RecetaPasos/RecetaPasos.module.css'

function RecetaPasos({ recetaId }) {
  const { pasos, isLoading, error, empty } = usePasosReceta(recetaId)

  return (
    <section
      className={styles.recetaPasos}
      aria-labelledby="receta-pasos-titulo"
    >
      <h2 id="receta-pasos-titulo">Preparación</h2>

      {isLoading && (
        <p className={styles.estado} role="status">
          Cargando pasos de preparación...
        </p>
      )}

      {!isLoading && error && (
        <p className={`${styles.estado} ${styles.estadoError}`} role="alert">
          No fue posible cargar los pasos de preparación.
        </p>
      )}

      {!isLoading && !error && empty && (
        <p className={styles.estado} role="status">
          Esta receta aún no tiene pasos de preparación.
        </p>
      )}

      {!isLoading && !error && !empty && (
        <ol className={styles.listaPasos}>
          {pasos.map((paso, indice) => (
            <li
              className={styles.paso}
              key={`${paso.numeroPaso}-${indice}`}
            >
              <span className={styles.numeroPaso} aria-hidden="true">
                {indice + 1}
              </span>
              <p className={styles.descripcionPaso}>{paso.descripcion}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default RecetaPasos
