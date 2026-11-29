import { Link, useParams } from 'react-router-dom'
import useReceta from '@/features/recetario/hooks/useReceta'
import styles from './RecetaDetallePage.module.css'

function RecetaDetallePage() {
  const { id } = useParams()
  const { receta, isLoading, error, empty } = useReceta(id)

  if (isLoading) {
    return <p className={styles.estado} role="status">Cargando receta...</p>
  }

  if (error) {
    return (
      <p className={styles.estadoError} role="alert">
        No se pudo cargar la receta: {error}
      </p>
    )
  }

  if (empty) {
    return <p className={styles.estado}>No se encontró la receta solicitada.</p>
  }

  const titulo = receta.nombre || receta.titulo || 'Detalle de receta'
  const descripcion = receta.descripcion || receta.resumen

  return (
    <article className={styles.detalle}>
      <header className={styles.encabezado}>
        <h1>{titulo}</h1>
        {descripcion ? <p>{descripcion}</p> : null}
      </header>
      <Link className={styles.botonCocina} to={`/recetas/${encodeURIComponent(id)}/cocina`}>
        Iniciar modo cocina
      </Link>
    </article>
  )
}

export default RecetaDetallePage