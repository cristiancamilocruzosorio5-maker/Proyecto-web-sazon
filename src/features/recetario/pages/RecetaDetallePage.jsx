import { useParams } from 'react-router-dom'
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

function RecetaDetallePage() {
  const { id } = useParams()
  const { receta, isLoading, error, empty } = useRecetaDetalle(id)

  const titulo = obtenerTexto(receta?.titulo ?? receta?.nombre ?? receta?.title, 'Receta sin título')
  const imagen = receta?.imagenPrincipal ?? receta?.imagen ?? receta?.urlImagen ?? receta?.image
  const metadatos = [
    {
      etiqueta: 'Tiempo',
      valor: obtenerTexto(receta?.tiempoPreparacion ?? receta?.tiempo ?? receta?.preparationTime, 'No especificado'),
    },
    {
      etiqueta: 'Porciones',
      valor: obtenerTexto(receta?.porciones ?? receta?.raciones ?? receta?.servings, 'No especificadas'),
    },
    {
      etiqueta: 'Dificultad',
      valor: obtenerTexto(receta?.dificultad ?? receta?.difficulty, 'No especificada'),
    },
    {
      etiqueta: 'Clasificación temática',
      valor: obtenerTexto(
        receta?.clasificacionTematica ?? receta?.clasificacion ?? receta?.categoria ?? receta?.theme,
        'Sin clasificación',
      ),
    },
  ]

  return (
    <article className={styles['receta-detalle-container']}>
      {isLoading && (
        <p className={styles.estado} role="status">
          Cargando receta...
        </p>
      )}

      {!isLoading && error && (
        <p className={`${styles.estado} ${styles['estado-error']}`} role="alert">
          No fue posible cargar la receta. Inténtalo de nuevo más tarde.
        </p>
      )}

      {!isLoading && !error && empty && (
        <p className={styles.estado} role="status">
          No se encontró la receta solicitada.
        </p>
      )}

      {!isLoading && !error && !empty && receta && (
        <section className={styles['informacion-general']} aria-labelledby="receta-titulo">
          <div className={styles['imagen-principal']}>
            {imagen ? (
              <img src={imagen} alt={titulo} />
            ) : (
              <p className={styles['imagen-no-disponible']}>Imagen de receta no disponible</p>
            )}
          </div>

          <div className={styles['contenido-principal']}>
            <h1 id="receta-titulo" className={styles.titulo}>
              {titulo}
            </h1>
            <ul className={styles.metadatos} aria-label="Información de la receta">
              {metadatos.map(({ etiqueta, valor }) => (
                <li className={styles.metadato} key={etiqueta}>
                  <span className={styles['metadato-etiqueta']}>{etiqueta}</span>
                  <span className={styles['metadato-valor']}>{valor}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  )
}

export default RecetaDetallePage
