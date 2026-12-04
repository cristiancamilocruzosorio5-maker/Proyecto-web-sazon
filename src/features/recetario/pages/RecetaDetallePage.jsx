import { Link, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import useProductos from '@/features/recetario/hooks/useProductos'
import useReceta from '@/features/recetario/hooks/useReceta'
import { describirIngrediente } from '@/features/recetario/utils/describirIngrediente'
import styles from './RecetaDetallePage.module.css'

function obtenerTexto(valor, alternativo = '') {
  if (valor == null || valor === '') return alternativo
  if (typeof valor === 'string' || typeof valor === 'number') return String(valor)
  if (Array.isArray(valor)) {
    return valor.map((elemento) => obtenerTexto(elemento)).filter(Boolean).join(', ')
  }
  if (typeof valor === 'object') {
    return obtenerTexto(
      valor.descripcion ??
        valor.nombreReceta ??
        valor.titulo ??
        valor.nombre ??
        valor.label ??
        valor.name ??
        valor.valor,
      alternativo,
    )
  }
  return alternativo
}

function RecetaDetallePage() {
  const { id } = useParams()
  const location = useLocation()
  const { isAuthenticated } = useAuth()
  const { receta, isLoading, error, empty } = useReceta(id)
  const { productos } = useProductos()

  if (isLoading) {
    return <p className={styles.estado} role="status">Cargando receta...</p>
  }

  if (error) {
    const mensaje = error instanceof Error ? error.message : 'Inténtalo de nuevo más tarde.'
    return (
      <p className={`${styles.estado} ${styles.estadoError}`} role="alert">
        No fue posible cargar la receta: {mensaje}
      </p>
    )
  }

  if (empty || !receta) {
    return (
      <p className={styles.estado} role="status">
        No se encontró la receta solicitada.
      </p>
    )
  }

  const titulo = obtenerTexto(
    receta.nombreReceta ?? receta.titulo ?? receta.nombre ?? receta.title,
    'Receta sin título',
  )
  const descripcion = obtenerTexto(receta.descripcion ?? receta.resumen)
  const imagen = obtenerTexto(
    receta.imagenPrincipal ?? receta.imagen ?? receta.urlImagen ?? receta.image,
  )
  const ingredientes = Array.isArray(receta.ingredientes) ? receta.ingredientes : []
  const pasos = Array.isArray(receta.pasosPreparacion ?? receta.pasos ?? receta.instrucciones)
    ? receta.pasosPreparacion ?? receta.pasos ?? receta.instrucciones
    : []
  const metadatos = [
    ['Preparación', obtenerTexto(receta.tiempoPreparacion ?? receta.tiempo, 'No especificado')],
    ['Cocción', obtenerTexto(receta.tiempoCoccion, 'No especificado')],
    ['Porciones', obtenerTexto(receta.porciones ?? receta.raciones, 'No especificadas')],
    ['Dificultad', obtenerTexto(receta.dificultad, 'No especificada')],
    ['Estado', obtenerTexto(receta.estado ?? receta.estadoPublicacion, 'No especificado')],
  ]

  return (
    <article className={styles.detalle}>
      <Link className={styles.enlaceVolver} to="/recetario">
        ← Volver al recetario
      </Link>

      <section className={styles.seccion}>
        <div className={styles.contenidoPrincipal}>
          <header className={styles.encabezado}>
            <h1>{titulo}</h1>
            {descripcion ? <p>{descripcion}</p> : null}
          </header>

          {receta.clasificacionTematica || receta.clasificacion || receta.categoria ? (
            <section className={styles.seccionContenido}>
              <h2>Clasificación temática</h2>
              <p>
                {obtenerTexto(
                  receta.clasificacionTematica ?? receta.clasificacion ?? receta.categoria,
                  'Sin clasificación',
                )}
              </p>
            </section>
          ) : null}

          <section className={styles.seccionContenido}>
            <h2>Ingredientes</h2>
            {ingredientes.length > 0 ? (
              <ul>
                {ingredientes.map((ingrediente, indice) => (
                  <li key={`${indice}-${obtenerTexto(ingrediente)}`}>
                    {describirIngrediente(ingrediente, productos)}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Esta receta aún no tiene ingredientes.</p>
            )}
          </section>

          <section className={styles.seccionContenido}>
            <h2>Preparación</h2>
            {pasos.length > 0 ? (
              <ol>
                {pasos.map((paso, indice) => (
                  <li key={`${indice}-${obtenerTexto(paso)}`}>
                    {obtenerTexto(paso, 'Paso sin descripción')}
                  </li>
                ))}
              </ol>
            ) : (
              <p>Esta receta aún no tiene pasos de preparación.</p>
            )}
          </section>

          {receta.notas || receta.consejos || receta.contenido ? (
            <section className={styles.seccionContenido}>
              <h2>Notas adicionales</h2>
              <p>{obtenerTexto(receta.notas ?? receta.consejos ?? receta.contenido)}</p>
            </section>
          ) : null}
        </div>

        <aside className={styles.panelLateral} aria-label="Imagen y datos de la receta">
          <div className={styles.imagenPrincipal}>
            {imagen ? (
              <img src={imagen} alt={titulo} />
            ) : (
              <p className={styles.imagenNoDisponible}>Imagen de receta no disponible</p>
            )}
          </div>

          <section className={styles.tarjetaMetadatos}>
            <h2>Detalles de la receta</h2>
            <ul className={styles.metadatos} aria-label="Información de la receta">
              {metadatos.map(([etiqueta, valor]) => (
                <li className={styles.metadato} key={etiqueta}>
                  <span className={styles.etiquetaMetadato}>{etiqueta}</span>
                  <strong className={styles.valorMetadato}>{valor}</strong>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </section>

      <nav className={styles.acciones} aria-label="Acciones de receta">
        <Link
          className={styles.botonCocina}
          to={isAuthenticated ? `/recetas/${encodeURIComponent(id)}/editar` : '/login'}
          state={isAuthenticated ? undefined : { from: location }}
        >
          Editar receta
        </Link>
        <Link
          className={styles.botonCocina}
          to={`/recetas/${encodeURIComponent(id)}/cocina`}
        >
          Iniciar modo cocina
        </Link>
      </nav>
    </article>
  )
}

export default RecetaDetallePage
