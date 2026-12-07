import { useState } from 'react'
import styles from './RecetaFormulario.module.css'

const DESCRIPTION_MAX_LENGTH = 1000
const descriptionMaxLabel = DESCRIPTION_MAX_LENGTH.toLocaleString('es-CO')

const emptyValues = {
  nombreReceta: '',
  descripcion: '',
  tiempoPreparacion: '',
  tiempoCoccion: '',
  porciones: '',
  dificultad: '',
  estado: 'borrador',
}

function RecetaFormulario({ initialValues, isLoading, onSubmit, submitLabel }) {
  const [values, setValues] = useState(() => ({ ...emptyValues, ...initialValues }))
  const defaultSubmitLabel = values.estado === 'publicada' ? 'Publicar receta' : 'Guardar borrador'

  function handleChange(event) {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({
      ...values,
      tiempoPreparacion: Number(values.tiempoPreparacion),
      tiempoCoccion: Number(values.tiempoCoccion),
      porciones: Number(values.porciones),
    })
  }

  return (
    <form className={styles.formulario} onSubmit={handleSubmit}>
      <fieldset className={styles.fieldset} disabled={isLoading}>
        <legend>Información básica de la receta</legend>
        <div className={styles.campos}>
          <label htmlFor="nombreReceta">Título de la receta</label>
          <input
            autoComplete="off"
            id="nombreReceta"
            maxLength="120"
            minLength="3"
            name="nombreReceta"
            onChange={handleChange}
            required
            type="text"
            value={values.nombreReceta}
          />

          <label htmlFor="descripcion">Descripción</label>
          <textarea
            aria-describedby="descripcion-ayuda"
            id="descripcion"
            maxLength={DESCRIPTION_MAX_LENGTH}
            name="descripcion"
            onChange={handleChange}
            required
            rows="4"
            value={values.descripcion}
          />
          <p aria-live="polite" className={styles.descriptionHint} id="descripcion-ayuda">
            Máximo {descriptionMaxLabel} caracteres ·{' '}
            {values.descripcion.length.toLocaleString('es-CO')}/{descriptionMaxLabel} escritos
          </p>

          <div className={styles.gridCampos}>
            <div className={styles.campo}>
              <label htmlFor="tiempoPreparacion">Preparación (minutos)</label>
              <input
                id="tiempoPreparacion"
                max="1440"
                min="1"
                name="tiempoPreparacion"
                onChange={handleChange}
                required
                type="number"
                value={values.tiempoPreparacion}
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor="tiempoCoccion">Cocción (minutos)</label>
              <input
                id="tiempoCoccion"
                max="1440"
                min="0"
                name="tiempoCoccion"
                onChange={handleChange}
                required
                type="number"
                value={values.tiempoCoccion}
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor="porciones">Porciones</label>
              <input
                id="porciones"
                max="100"
                min="1"
                name="porciones"
                onChange={handleChange}
                required
                type="number"
                value={values.porciones}
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor="dificultad">Dificultad</label>
              <select
                id="dificultad"
                name="dificultad"
                onChange={handleChange}
                required
                value={values.dificultad}
              >
                <option disabled value="">Selecciona una opción</option>
                <option value="facil">Fácil</option>
                <option value="media">Media</option>
                <option value="dificil">Difícil</option>
              </select>
            </div>

            <div className={styles.campo}>
              <label htmlFor="estado">Estado de publicación</label>
              <select
                id="estado"
                name="estado"
                onChange={handleChange}
                required
                value={values.estado}
              >
                <option value="borrador">Borrador</option>
                <option value="publicada">Publicada</option>
              </select>
            </div>
          </div>
        </div>
      </fieldset>

      <button className={styles.submitButton} disabled={isLoading} type="submit">
        {isLoading ? 'Guardando...' : submitLabel || defaultSubmitLabel}
      </button>
    </form>
  )
}

export default RecetaFormulario
