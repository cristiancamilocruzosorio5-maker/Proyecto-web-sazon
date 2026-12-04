import { Link, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import RecetaIngredientes from '@/features/recetario/components/RecetaIngredientes/RecetaIngredientes'
import RecetaPasos from '@/features/recetario/components/RecetaPasos/RecetaPasos'
import useRecetaDetalle from '@/features/recetario/hooks/useRecetaDetalle.js'
import styles from '@/features/recetario/pages/RecetaDetallePage.module.css'

function obtenerTexto(valor, alternativo = '') {
  if (valor == null || valor === '') return alternativo
  if (typeof valor === 'string' || typeof valor === 'number') {
    return String(valor)
  }
  if (Array.isArray(valor)) {
    return valor
      .map((elemento) => obtenerTexto(elemento))
      .filter(Boolean)
      .join(', ')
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
  const { receta, isLoading, error, empty } = useRecetaDetalle(id)

  const titulo = obtenerTexto(
    receta?.nombreReceta ??
      receta?.titulo ??
      receta?.nombre ??
      receta?.title,
    'Receta sin título',
  )
  const imagen = obtenerTexto(
    receta?.imagenPrincipal ??
      receta?.imagen ??
      receta?.urlImagen ??
      receta?.image,
  )
  const metadatos = [
    {
      etiqueta: 'Preparación',
      valor: obtenerTexto(
        receta?.tiempoPreparacion ??
          receta?.tiempo ??
          receta?.preparationTime,
        'No especificado',
      ),
    },
    {
      etiqueta: 'Cocción',
      valor: obtenerTexto(
        receta?.tiempoCoccion ?? receta?.cookingTime,
        'No especificado',
      ),
    },
    {
      etiqueta: 'Porciones',
      valor: obtenerTexto(
        receta?.porciones ?? receta?.raciones ?? receta?.servings,
        'No especificadas',
      ),
    },
    {
      etiqueta: 'Dificultad',
      valor: obtenerTexto(
        receta?.dificultad ?? receta?.difficulty,
        'No especificada',
      ),
    },
    {
      etiqueta: 'Estado',
      valor: obtenerTexto(
        receta?.estadoPublicacion ?? receta?.estado,
        'Sin publicar',
      ),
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

      {!isLoading && !error && (empty || !receta) && (
        <p className={styles.estado} role="status">
          No se encontró la receta solicitada.
        </p>
      )}

      {!isLoading && !error && !empty && receta && (
        <>
          <section className={styles.seccion} aria-labelledby="receta-titulo">
            <div className={styles.contenidoPrincipal}>
              <div className={styles.encabezado}>
                <h1 id="receta-titulo">{titulo}</h1>
                {receta.descripcion || receta.resumen ? (
                  <p>{obtenerTexto(receta.descripcion ?? receta.resumen)}</p>
                ) : null}
                <p>
                  Estado:{' '}
                  {obtenerTexto(
                    receta.estadoPublicacion ?? receta.estado,
                    'Sin publicar',
                  )}
                </p>
              </div>

              <section
                className={styles.seccionContenido}
                aria-labelledby="clasificacion-titulo"
              >
                <h2 id="clasificacion-titulo">Clasificación temática</h2>
                <p>
                  {obtenerTexto(
                    receta.clasificacionTematica ??
                      receta.clasificacion ??
                      receta.categoria ??
                      receta.theme,
                    'Sin clasificación',
                  )}
                </p>
              </section>

              <RecetaIngredientes recetaId={id} />
              <RecetaPasos recetaId={id} />

              {receta.notas || receta.consejos || receta.contenido ? (
                <section
                  className={styles.seccionContenido}
                  aria-labelledby="notas-titulo"
                >
                  <h2 id="notas-titulo">Notas adicionales</h2>
                  <p>
                    {obtenerTexto(
                      receta.notas ?? receta.consejos ?? receta.contenido,
                    )}
                  </p>
                </section>
              ) : null}
            </div>

            <aside
              className={styles.panelLateral}
              aria-label="Imagen y datos de la receta"
            >
              <div className={styles.imagenPrincipal}>
                {imagen ? (
                  <img src={imagen} alt={titulo} />
                ) : (
                  <p className={styles.imagenNoDisponible}>
                    Imagen de receta no disponible
                  </p>
                )}
              </div>

              <section
                className={styles.tarjetaMetadatos}
                aria-labelledby="metadatos-titulo"
              >
                <h2 id="metadatos-titulo">Detalles de la receta</h2>
                <ul
                  className={styles.metadatos}
                  aria-label="Información de la receta"
                >
                  {metadatos.map(({ etiqueta, valor }) => (
                    <li className={styles.metadato} key={etiqueta}>
                      <span className={styles.etiquetaMetadato}>
                        {etiqueta}
                      </span>
                      <strong className={styles.valorMetadato}>
                        {valor}
                      </strong>
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </section>

          <nav className={styles.acciones} aria-label="Acciones de receta">
            <Link
              className={styles.botonCocina}
              to={
                isAuthenticated
                  ? `/recetas/${encodeURIComponent(id)}/editar`
                  : '/login'
              }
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
        </>
      )}
    </article>
  )
}

export default RecetaDetallePage
