import { Link, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import RecetaIngredientes from '@/features/recetario/components/RecetaIngredientes/RecetaIngredientes'
import useRecetaDetalle from '@/features/recetario/hooks/useRecetaDetalle.js'
import styles from '@/features/recetario/pages/RecetaDetallePage.module.css'

function obtenerTexto(valor, alternativo) {
  if (valor == null || valor === '') return alternativo
  if (Array.isArray(valor)) return valor.map((elemento) => obtenerTexto(elemento, '')).filter(Boolean).join(', ')
  if (typeof valor === 'object') {
    return obtenerTexto(valor.nombre ?? valor.titulo ?? valor.label ?? valor.name, alternativo)
  }
  return String(valor)
}

function obtenerTextoPaso(paso) {
  if (typeof paso === 'string' || typeof paso === 'number') return String(paso)
  return obtenerTexto(paso?.descripcion ?? paso?.instruccion ?? paso?.texto, '')
}

function RecetaDetallePage() {
  const { id } = useParams()
  const location = useLocation()
  const { isAuthenticated } = useAuth()
  const { receta, isLoading, error, empty } = useRecetaDetalle(id)

  const titulo = obtenerTexto(
    receta?.nombreReceta ?? receta?.titulo ?? receta?.nombre ?? receta?.title,
    'Receta sin título',
  )
  const descripcion = obtenerTexto(receta?.descripcion, '')
  const imagen = receta?.imagenPrincipal ?? receta?.imagen ?? receta?.urlImagen ?? receta?.image
  const tiempoPreparacion =
    receta?.tiempoPreparacion ?? receta?.tiempo ?? receta?.preparationTime
  const tiempoCoccion = receta?.tiempoCoccion ?? receta?.cookingTime
  const pasos = receta?.pasosPreparacion ?? receta?.pasos ?? receta?.instrucciones
  const notas = receta?.notas ?? receta?.consejos ?? receta?.contenido
  const metadatos = [
    {
      etiqueta: 'Preparación',
      valor: obtenerTexto(tiempoPreparacion, 'No especificado'),
    },
    {
      etiqueta: 'Cocción',
      valor: obtenerTexto(tiempoCoccion, 'No especificado'),
    },
    {
      etiqueta: 'Porciones',
      valor: obtenerTexto(receta?.porciones ?? receta?.raciones ?? receta?.servings, 'No especificadas'),
    },
    {
      etiqueta: 'Dificultad',
      valor: obtenerTexto(receta?.dificultad ?? receta?.difficulty, 'No especificada'),
    },
  ]

  return (
    <article className={styles.detalle}>
      <Link className={styles.enlaceVolver} to="/recetario">
        ← Volver al recetario
      </Link>

      {isLoading && (
        <p className={styles.estado} role="status">
          Cargando receta...
        </p>
      )}

      {!isLoading && error && (
        <p className={`${styles.estado} ${styles.estadoError}`} role="alert">
          No fue posible cargar la receta. Inténtalo de nuevo más tarde.
        </p>
      )}

      {!isLoading && !error && empty && (
        <p className={styles.estado} role="status">
          No se encontró la receta solicitada.
        </p>
      )}

      {!isLoading && !error && !empty && receta && (
        <section className={styles.seccion} aria-labelledby="receta-titulo">
          <div className={styles.contenidoPrincipal}>
            <div className={styles.encabezado}>
              <h1 id="receta-titulo">{titulo}</h1>
              {descripcion && <p>{descripcion}</p>}
              <p>Estado: {receta.estadoPublicacion ?? receta.estado ?? 'Sin publicar'}</p>
            </div>

            <section className={styles.seccionContenido} aria-labelledby="clasificacion-titulo">
              <h2 id="clasificacion-titulo">Clasificación temática</h2>
              <p>
                {obtenerTexto(
                  receta?.clasificacionTematica ??
                    receta?.clasificacion ??
                    receta?.categoria ??
                    receta?.theme,
                  'Sin clasificación',
                )}
              </p>
            </section>

            <RecetaIngredientes recetaId={id} />

            {pasos && (
              <section className={styles.seccionContenido} aria-labelledby="preparacion-titulo">
                <h2 id="preparacion-titulo">Preparación</h2>
                {Array.isArray(pasos) ? (
                  <ol>
                    {pasos.map((paso, indice) => (
                      <li key={paso?.id ?? paso?.numeroPaso ?? `${indice}-${obtenerTextoPaso(paso)}`}>
                        {obtenerTextoPaso(paso)}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p>{obtenerTexto(pasos, '')}</p>
                )}
              </section>
            )}

            {notas && (
              <section className={styles.seccionContenido} aria-labelledby="notas-titulo">
                <h2 id="notas-titulo">Notas adicionales</h2>
                <p>{obtenerTexto(notas, '')}</p>
              </section>
            )}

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
          </div>

          <aside className={styles.panelLateral} aria-label="Imagen y datos de la receta">
            <div className={styles.imagenPrincipal}>
              {imagen ? (
                <img src={imagen} alt={titulo} />
              ) : (
                <p className={styles.imagenNoDisponible}>Imagen de receta no disponible</p>
              )}
            </div>

            <section className={styles.tarjetaMetadatos} aria-labelledby="metadatos-titulo">
              <h2 id="metadatos-titulo">Detalles de la receta</h2>
              <ul className={styles.metadatos} aria-label="Información de la receta">
                {metadatos.map(({ etiqueta, valor }) => (
                  <li className={styles.metadato} key={etiqueta}>
                    <span className={styles.etiquetaMetadato}>{etiqueta}</span>
                    <strong className={styles.valorMetadato}>{valor}</strong>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </section>
      )}
    </article>
  )
}

export default RecetaDetallePage
