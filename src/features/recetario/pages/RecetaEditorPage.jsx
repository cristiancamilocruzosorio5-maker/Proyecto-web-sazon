import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import RecetaFormulario from '@/features/recetario/components/RecetaFormulario/RecetaFormulario'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import styles from './RecetaEditorPage.module.css'

function RecetaEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { receta, isLoading, error, cargarReceta, guardarReceta } = useRecetaEditor()
  const isEditing = Boolean(id)

  useEffect(() => {
    if (id) cargarReceta(id)
  }, [id, cargarReceta])

  async function handleSubmit(datos) {
    const saved = await guardarReceta(
      { ...datos, estado: receta?.estado || 'borrador' },
      id,
    )
    if (saved) {
      navigate('/recetario', {
        replace: true,
        state: { successMessage: isEditing ? 'Receta actualizada.' : 'Receta guardada como borrador.' },
      })
    }
  }

  return (
    <section className={styles.editor}>
      <Link className={styles.backLink} to="/recetario">← Volver al recetario</Link>
      <header>
        <h1>{isEditing ? 'Editar receta' : 'Nueva receta'}</h1>
        <p>Completa la información para {isEditing ? 'actualizar' : 'crear'} tu receta.</p>
      </header>

      {error && <p className={styles.error} role="alert">{error}</p>}
      {isLoading && !receta && <p role="status">Cargando receta...</p>}
      {(!isEditing || receta) && (
        <RecetaFormulario
          initialValues={receta}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          submitLabel={isEditing ? 'Guardar cambios' : 'Guardar borrador'}
        />
      )}
    </section>
  )
}

export default RecetaEditorPage
