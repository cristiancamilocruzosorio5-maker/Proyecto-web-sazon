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
          No hay recetas disponibles todavía. Crea una receta nueva para comenzar.
        </article>
      )}
      {recetas.length > 0 && (
        <ul className={styles.recipeList}>
          {recetas.map((receta) => (
            <li className={styles.recipeCard} key={receta.id}>
              <div>
                <h2>{receta.nombreReceta}</h2>
                <p>{receta.descripcion}</p>
                <span className={styles.recipeMeta}>
                  {receta.tiempoPreparacion + receta.tiempoCoccion} min · {receta.porciones} porciones ·{' '}
                  {receta.dificultad} · {receta.estado === 'publicada' ? 'Publicada' : 'Borrador'}
                </span>
              </div>
              <Link className={styles.editLink} to={`/recetas/${receta.id}/editar`}>
                Editar
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default RecetarioPage
