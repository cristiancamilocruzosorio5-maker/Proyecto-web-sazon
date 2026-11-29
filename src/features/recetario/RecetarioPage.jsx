import { useState } from 'react'
import { recetarioService } from './services/recetarioService'
import styles from './RecetarioPage.module.css'

const initialForm = {
  titulo: '',
  descripcion: '',
  tiempoPreparacion: '',
  tiempoCoccion: '',
  porciones: '',
  dificultad: '',
}

function RecetarioPage() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  function closeForm() {
    if (isSaving) return
    setIsFormOpen(false)
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSaving(true)
    setError('')
    setSuccess('')

    try {
      await recetarioService.createReceta({
        ...form,
        tiempoPreparacion: Number(form.tiempoPreparacion),
        tiempoCoccion: Number(form.tiempoCoccion),
        porciones: Number(form.porciones),
        estado: 'borrador',
      })
      setForm(initialForm)
      setIsFormOpen(false)
      setSuccess('Receta guardada como borrador.')
    } catch {
      setError('No fue posible guardar la receta. Inténtalo de nuevo.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className={styles.module}>
      <header className={styles.header}>
        <div>
          <h1>Recetario y Contenido</h1>
          <p>Descubre recetas oficiales, técnicas culinarias y contenido temático por ocasión.</p>
        </div>
        <button
          className={styles.addButton}
          type="button"
          onClick={() => {
            setSuccess('')
            setIsFormOpen(true)
          }}
        >
          <span aria-hidden="true">+</span> Nueva receta
        </button>
      </header>

      {success && <p className={styles.successMessage} role="status">{success}</p>}

      <article className={styles.placeholderCard}>
        Tus recetas aparecerán aquí. Crea una receta nueva para comenzar.
      </article>

      {isFormOpen && (
        <div className={styles.overlay} onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeForm()
        }}>
          <section
            aria-labelledby="recipe-form-title"
            aria-modal="true"
            className={styles.dialog}
            role="dialog"
          >
            <header className={styles.dialogHeader}>
              <div>
                <h2 id="recipe-form-title">Crear nueva receta</h2>
                <p>Completa la información básica. La receta se guardará como borrador.</p>
              </div>
              <button
                aria-label="Cerrar formulario"
                className={styles.closeButton}
                disabled={isSaving}
                onClick={closeForm}
                type="button"
              >
                ×
              </button>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.fullWidth}>
                Título
                <input
                  autoFocus
                  maxLength="120"
                  name="titulo"
                  onChange={handleChange}
                  placeholder="Ej. Arepas de choclo"
                  required
                  value={form.titulo}
                />
              </label>

              <label className={styles.fullWidth}>
                Descripción
                <textarea
                  maxLength="500"
                  name="descripcion"
                  onChange={handleChange}
                  placeholder="Describe brevemente la receta"
                  required
                  rows="3"
                  value={form.descripcion}
                />
              </label>

              <label>
                Tiempo de preparación (min)
                <input
                  min="1"
                  name="tiempoPreparacion"
                  onChange={handleChange}
                  required
                  type="number"
                  value={form.tiempoPreparacion}
                />
              </label>

              <label>
                Tiempo de cocción (min)
                <input
                  min="0"
                  name="tiempoCoccion"
                  onChange={handleChange}
                  required
                  type="number"
                  value={form.tiempoCoccion}
                />
              </label>

              <label>
                Porciones
                <input
                  min="1"
                  name="porciones"
                  onChange={handleChange}
                  required
                  type="number"
                  value={form.porciones}
                />
              </label>

              <label>
                Dificultad
                <select
                  name="dificultad"
                  onChange={handleChange}
                  required
                  value={form.dificultad}
                >
                  <option disabled value="">Selecciona una dificultad</option>
                  <option value="facil">Fácil</option>
                  <option value="media">Media</option>
                  <option value="dificil">Difícil</option>
                </select>
              </label>

              {error && <p className={styles.errorMessage} role="alert">{error}</p>}

              <footer className={styles.formActions}>
                <button
                  className={styles.cancelButton}
                  disabled={isSaving}
                  onClick={closeForm}
                  type="button"
                >
                  Cancelar
                </button>
                <button className={styles.addButton} disabled={isSaving} type="submit">
                  {isSaving ? 'Guardando...' : 'Guardar borrador'}
                </button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </section>
  )
}

export default RecetarioPage
