import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Alerta from '@/features/recetario/components/Alerta/Alerta'
import RecetaBtnNuevo from '@/features/recetario/components/RecetaBtnNuevo/RecetaBtnNuevo'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import styles from './RecetarioPage.module.css'

function RecetarioPage() {
  const { recetas, isLoading, error, cargarRecetas } = useRecetaEditor()

  useEffect(() => {
    cargarRecetas()
  }, [cargarRecetas])

  return (
    <section className={styles.module}>
      <header className={styles.header}>
        <div>
          <h1>Recetario y Contenido</h1>
          <p>Descubre recetas oficiales, técnicas culinarias y contenido temático por ocasión.</p>
        </div>
        <RecetaBtnNuevo />
      </header>

      {error && <Alerta tipo="error">{error}</Alerta>}
      {isLoading && <p role="status">Cargando recetas...</p>}

      {!isLoading && !error && recetas.length === 0 && (
        <article className={styles.placeholderCard}>
          <p>No hay recetas disponibles todavía. Crea una receta nueva para comenzar.</p>
          <Link className={styles.editLink} to="/recetas/1">
            Ver detalle de receta de ejemplo
          </Link>
        </article>
      )}

      {recetas.length > 0 && (
        <ul className={styles.recipeList}>
          {recetas.map((receta) => (
            <li className={styles.recipeCard} key={receta.id}>
              <div>
                <h2>{receta.nombreReceta ?? receta.titulo ?? 'Receta sin título'}</h2>
                <p>{receta.descripcion}</p>
                <span className={styles.recipeMeta}>
                  {(receta.tiempoPreparacion ?? 0) + (receta.tiempoCoccion ?? 0)} min ·{' '}
                  {receta.porciones} porciones · {receta.dificultad} ·{' '}
                  {receta.estado === 'publicada' ? 'Publicada' : 'Borrador'}
                </span>
              </div>
              <div>
                <Link className={styles.editLink} to={`/recetas/${receta.id}`}>
                  Ver detalle
                </Link>{' '}
                <Link className={styles.editLink} to={`/recetas/${receta.id}/editar`}>
                  Editar
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default RecetarioPage
