import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useModoCocina from '@/features/recetario/hooks/useModoCocina'
import styles from './ModoCocinaPage.module.css'

function ModoCocinaPage() {
  const { id } = useParams()
  const { receta, pasos, isLoading, error, empty } = useModoCocina(id)
  const [navegacion, setNavegacion] = useState({ id, paso: 0 })
  const pasoActual = navegacion.id === id ? navegacion.paso : 0
  const estaFinalizado = pasos.length > 0 && pasoActual >= pasos.length
  const titulo = receta?.nombre || receta?.titulo || 'Modo cocina'

  if (isLoading) {
    return (
      <section className={styles.pagina} aria-live="polite">
        <p className={styles.estado} role="status">Cargando los pasos de la receta...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className={styles.pagina}>
        <p className={styles.estadoError} role="alert">
          No se pudo cargar la receta: {error}
        </p>
        <Link className={styles.enlace} to={`/recetas/${encodeURIComponent(id)}`}>
          Volver al detalle
        </Link>
      </section>
    )
  }

  if (empty) {
    return (
      <section className={styles.pagina}>
        <h1>Modo cocina</h1>
        <p className={styles.estado}>Esta receta aún no tiene pasos de preparación.</p>
        <Link className={styles.enlace} to={`/recetas/${encodeURIComponent(id)}`}>
          Volver al detalle
        </Link>
      </section>
    )
  }

  return (
    <section className={styles.pagina}>
      <header className={styles.encabezado}>
        <Link className={styles.enlace} to={`/recetas/${encodeURIComponent(id)}`}>
          Volver al detalle
        </Link>
        <h1>{titulo}</h1>
        <p>Modo cocina</p>
      </header>

      <section className={styles.experiencia} aria-label="Preparación paso a paso">
        <ol className={styles.progreso} aria-label="Progreso de preparación">
          {pasos.map((_, indice) => {
            const claseEstado =
              indice < pasoActual
                ? styles.completado
                : indice === pasoActual && !estaFinalizado
                  ? styles['en-curso']
                  : styles.pendiente

            return (
              <li
                key={`${indice}-${pasos[indice]}`}
                className={`${styles.indicador} ${claseEstado}`}
                aria-current={indice === pasoActual && !estaFinalizado ? 'step' : undefined}
              >
                <span className={styles.viñeta} aria-hidden="true" />
                <span className={styles.soloLectores}>
                  Paso {indice + 1}: {indice < pasoActual ? 'completado' : indice === pasoActual && !estaFinalizado ? 'en curso' : 'pendiente'}
                </span>
              </li>
            )
          })}
        </ol>

        {estaFinalizado ? (
          <div className={styles.tarjetaFinal} role="status">
            <h2>¡Preparación terminada!</h2>
            <p>Has completado todos los pasos de {titulo}.</p>
          </div>
        ) : (
          <article className={styles.tarjetaPaso} aria-live="polite">
            <p className={styles.contador}>
              Paso {pasoActual + 1} de {pasos.length}
            </p>
            <p className={styles.descripcionPaso}>{pasos[pasoActual]}</p>
          </article>
        )}

        <nav className={styles.controles} aria-label="Navegación de pasos">
          <button
            className={styles.boton}
            type="button"
            onClick={() =>
              setNavegacion({ id, paso: Math.max(0, pasoActual - 1) })
            }
            disabled={pasoActual === 0}
          >
            Anterior
          </button>
          <button
            className={`${styles.boton} ${styles.botonSiguiente}`}
            type="button"
            onClick={() =>
              setNavegacion({ id, paso: Math.min(pasos.length, pasoActual + 1) })
            }
            disabled={estaFinalizado}
          >
            Siguiente
          </button>
        </nav>
      </section>
    </section>
  )
}

export default ModoCocinaPage