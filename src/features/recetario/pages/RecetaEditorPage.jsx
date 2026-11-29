import { useState } from 'react'
import EditorPasos from '@/features/recetario/components/EditorPasos/EditorPasos'
import { construirPasosNumerados } from '@/features/recetario/utils/ordenarPasos'
import styles from './RecetaEditorPage.module.css'

function RecetaEditorPage() {
  const [pasos, setPasos] = useState([''])
  const [pasosFinales, setPasosFinales] = useState(null)

  function guardarPreparacion(event) {
    event.preventDefault()
    setPasosFinales(construirPasosNumerados(pasos))
  }

  function actualizarPasos(nuevosPasos) {
    setPasos(nuevosPasos)
    setPasosFinales(null)
  }

  return (
    <section className={styles.pagina}>
      <header className={styles.encabezado}>
        <h1>Editor de receta</h1>
        <p>Organiza la preparación en pasos claros y secuenciales.</p>
      </header>

      <form className={styles.formulario} onSubmit={guardarPreparacion}>
        <EditorPasos pasos={pasos} onChange={actualizarPasos} />
        <button className={styles.botonGuardar} type="submit" disabled={pasos.length === 0}>
          Vista previa de preparación
        </button>
      </form>

      {pasosFinales ? (
        <section className={styles.vistaPrevia} aria-live="polite">
          <h2>Vista previa</h2>
          <ol>
            {pasosFinales.map(({ numero, descripcion }) => (
              <li key={numero}>{descripcion}</li>
            ))}
          </ol>
        </section>
      ) : null}
    </section>
  )
}

export default RecetaEditorPage