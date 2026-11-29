import styles from './EditorPasos.module.css'
import {
  agregarPaso,
  actualizarPaso,
  bajarPaso,
  eliminarPaso,
  subirPaso,
} from '@/features/recetario/utils/ordenarPasos'

/**
 * @param {{ pasos: string[], onChange: (pasos: string[]) => void }} props
 */
function EditorPasos({ pasos, onChange }) {
  return (
    <section className={styles['receta-editor-pasos']} aria-labelledby="editor-pasos-titulo">
      <div className={styles.encabezado}>
        <div>
          <h2 id="editor-pasos-titulo">Pasos de preparación</h2>
          <p>Redacta cada paso y ajusta su orden con los controles.</p>
        </div>
        <button
          type="button"
          className={styles.botonAgregar}
          onClick={() => onChange(agregarPaso(pasos))}
        >
          Agregar paso
        </button>
      </div>

      {pasos.length === 0 ? (
        <p className={styles.estadoVacio}>Aún no hay pasos. Agrega el primero para comenzar.</p>
      ) : (
        <ol className={styles.lista}>
          {pasos.map((paso, indice) => {
            const idCampo = `paso-preparacion-${indice + 1}`

            return (
              <li className={styles.paso} key={idCampo}>
                <div className={styles.campo}>
                  <label htmlFor={idCampo}>Paso {indice + 1}</label>
                  <textarea
                    id={idCampo}
                    name={`paso-${indice + 1}`}
                    value={paso}
                    onChange={(event) =>
                      onChange(actualizarPaso(pasos, indice, event.target.value))
                    }
                    required
                    rows={3}
                  />
                </div>
                <div className={styles.controles} aria-label={`Controles del paso ${indice + 1}`}>
                  <button
                    type="button"
                    onClick={() => onChange(subirPaso(pasos, indice))}
                    disabled={indice === 0}
                    aria-label={`Subir paso ${indice + 1}`}
                  >
                    Subir
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(bajarPaso(pasos, indice))}
                    disabled={indice === pasos.length - 1}
                    aria-label={`Bajar paso ${indice + 1}`}
                  >
                    Bajar
                  </button>
                  <button
                    type="button"
                    className={styles.botonEliminar}
                    onClick={() => onChange(eliminarPaso(pasos, indice))}
                    aria-label={`Eliminar paso ${indice + 1}`}
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

export default EditorPasos