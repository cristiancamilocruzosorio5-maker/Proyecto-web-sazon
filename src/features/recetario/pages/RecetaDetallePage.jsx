import { Link, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import useProductos from '@/features/recetario/hooks/useProductos'
import useReceta from '@/features/recetario/hooks/useReceta'
import { describirIngrediente } from '@/features/recetario/utils/describirIngrediente'
import styles from './RecetaDetallePage.module.css'

function RecetaDetallePage() {
  const { id } = useParams()
  const { receta, isLoading, error, empty } = useReceta(id)
  const { productos } = useProductos()
  const location = useLocation()
  const { isAuthenticated } = useAuth()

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
  const ingredientes = Array.isArray(receta.ingredientes) ? receta.ingredientes : []
  const pasos = Array.isArray(receta.pasos) ? receta.pasos : []

  return (
    <article className={styles.detalle}>
      <div className={styles.encabezado}>
        <h1>{titulo}</h1>
        {descripcion ? <p>{descripcion}</p> : null}
        <p>Estado: {receta.estadoPublicacion || 'Sin publicar'}</p>
      </div>
      <section className={styles.seccion}>
        <h2>Ingredientes</h2>
        {ingredientes.length > 0 ? (
          <ul>
            {ingredientes.map((ingrediente, indice) => (
             <li key={ingrediente.productoId ?? indice}>{describirIngrediente(ingrediente, productos)}</li>
            ))}
          </ul>
        ) : (
          <p>Esta receta aún no tiene ingredientes.</p>
        )}
      </section>
      <section className={styles.seccion}>
        <h2>Preparación</h2>
        {pasos.length > 0 ? (
          <ol>
            {pasos.map((paso, indice) => (
              <li key={paso.numero || indice}>
                {typeof paso === 'string' ? paso : paso.descripcion}
              </li>
            ))}
          </ol>
        ) : (
          <p>Esta receta aún no tiene pasos de preparación.</p>
        )}
      </section>
      <Link
        className={styles.botonCocina}
        to={isAuthenticated ? `/recetas/${encodeURIComponent(id)}/editar` : '/login'}
        state={isAuthenticated ? undefined : { from: location }}
      >
        Editar receta
      </Link>
      <Link className={styles.botonCocina} to={`/recetas/${encodeURIComponent(id)}/cocina`}>
        Iniciar modo cocina
      </Link>
    </article>
  )
}

export default RecetaDetallePage
