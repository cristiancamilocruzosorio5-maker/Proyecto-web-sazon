import { useState } from 'react'
import EditorPasos from '@/features/recetario/components/EditorPasos/EditorPasos'
import useCrearReceta from '@/features/recetario/hooks/useCrearReceta'
import { construirPasosNumerados } from '@/features/recetario/utils/ordenarPasos'
import styles from './RecetaEditorPage.module.css'

function RecetaEditorPage() {
  const [titulo, setTitulo] = useState('')
  const [ingredientes, setIngredientes] = useState([''])
  const [pasos, setPasos] = useState([''])
  const [estadoPublicacion, setEstadoPublicacion] = useState('borrador')
  const [recetaGuardada, setRecetaGuardada] = useState(null)
  const { guardarReceta, isSaving, error } = useCrearReceta()

  function actualizarPasos(nuevosPasos) {
    setPasos(nuevosPasos)
    setRecetaGuardada(null)
  }

  function actualizarIngrediente(indice, valor) {
    setIngredientes((actuales) =>
      actuales.map((ingrediente, index) => (index === indice ? valor : ingrediente)),
    )
    setRecetaGuardada(null)
  }

  function agregarIngrediente() {
    setIngredientes((actuales) => [...actuales, ''])
    setRecetaGuardada(null)
  }

  function eliminarIngrediente(indice) {
    setIngredientes((actuales) =>
      actuales.length === 1 ? [''] : actuales.filter((_, index) => index !== indice),
    )
    setRecetaGuardada(null)
  }

  async function guardarPreparacion(event) {
    event.preventDefault()
    setRecetaGuardada(null)
    const resultado = await guardarReceta({
      titulo: titulo.trim(),
      ingredientes: ingredientes.map((ingrediente) => ingrediente.trim()),
      pasos: construirPasosNumerados(pasos),
      estadoPublicacion,
    })
    if (resultado.receta) setRecetaGuardada(resultado.receta)
  }

  return (
    <section className={styles.pagina}>
      <div className={styles.encabezado}>
        <h1>Editor de receta</h1>
        <p>Completa la receta, organiza sus pasos y define su estado de publicación.</p>
      </div>

      <form className={styles.formulario} onSubmit={guardarPreparacion}>
        <div className={styles.campo}>
          <label htmlFor="titulo-receta">Nombre de la receta</label>
          <input
            id="titulo-receta"
            name="titulo"
            type="text"
            value={titulo}
            onChange={(event) => {
              setTitulo(event.target.value)
              setRecetaGuardada(null)
            }}
            required
          />
        </div>

        <fieldset className={styles.ingredientes}>
          <legend>Ingredientes</legend>
          {ingredientes.map((ingrediente, indice) => {
            const idIngrediente = `ingrediente-${indice + 1}`
            return (
              <div className={styles.filaIngrediente} key={idIngrediente}>
                <div className={styles.campo}>
                  <label htmlFor={idIngrediente}>Ingrediente {indice + 1}</label>
                  <input
                    id={idIngrediente}
                    name={`ingrediente-${indice + 1}`}
                    type="text"
                    value={ingrediente}
                    onChange={(event) => actualizarIngrediente(indice, event.target.value)}
                    required
                  />
                </div>
                <button
                  className={styles.botonSecundario}
                  type="button"
                  onClick={() => eliminarIngrediente(indice)}
                  aria-label={`Eliminar ingrediente ${indice + 1}`}
                >
                  Eliminar
                </button>
              </div>
            )
          })}
          <button className={styles.botonSecundario} type="button" onClick={agregarIngrediente}>
            Agregar ingrediente
          </button>
        </fieldset>

        <EditorPasos pasos={pasos} onChange={actualizarPasos} />

        <div className={styles.campo}>
          <label htmlFor="estado-publicacion">Estado de publicación</label>
          <select
            id="estado-publicacion"
            name="estadoPublicacion"
            value={estadoPublicacion}
            onChange={(event) => {
              setEstadoPublicacion(event.target.value)
              setRecetaGuardada(null)
            }}
          >
            <option value="borrador">Borrador</option>
            <option value="publicada">Publicada</option>
          </select>
        </div>

        {error ? <p className={styles.error} role="alert">No se pudo guardar la receta: {error}</p> : null}
        <button
          className={styles.botonGuardar}
          type="submit"
          disabled={isSaving || pasos.length === 0}
        >
          {isSaving ? 'Guardando...' : 'Guardar receta'}
        </button>
      </form>

      {recetaGuardada ? (
        <section className={styles.vistaPrevia} aria-live="polite">
          <h2>Receta guardada correctamente</h2>
          <p>
            {recetaGuardada.titulo || titulo} ·{' '}
            {recetaGuardada.estadoPublicacion || estadoPublicacion}
          </p>
          <h3>Ingredientes</h3>
          <ul>
            {(recetaGuardada.ingredientes || ingredientes).map((ingrediente, indice) => (
              <li key={`${indice}-${ingrediente}`}>{ingrediente}</li>
            ))}
          </ul>
          <h3>Pasos de preparación</h3>
          <ol>
            {(recetaGuardada.pasos || construirPasosNumerados(pasos)).map(({ numero, descripcion }) => (
              <li key={numero}>{descripcion}</li>
            ))}
          </ol>
        </section>
      ) : null}
    </section>
  )
}

export default RecetaEditorPage