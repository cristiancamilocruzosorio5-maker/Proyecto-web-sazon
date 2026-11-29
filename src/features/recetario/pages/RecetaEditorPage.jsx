import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Alerta from '@/features/recetario/components/Alerta/Alerta'
import RecetaFormulario from '@/features/recetario/components/RecetaFormulario/RecetaFormulario'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import styles from './RecetaEditorPage.module.css'

function RecetaEditorPage() {
  const { id } = useParams()
  const { receta, isLoading, error, success, cargarReceta, guardarReceta } = useRecetaEditor()
  const isEditing = Boolean(id)

  useEffect(() => {
    if (id) cargarReceta(id)
  }, [id, cargarReceta])

  async function handleSubmit(datos) {
    await guardarReceta(datos, id)
  }

  return (
    <section className={styles.editor}>
      <Link className={styles.backLink} to="/recetario">← Volver al recetario</Link>
      <header>
        <h1>{isEditing ? 'Editar receta' : 'Nueva receta'}</h1>
        <p>Completa la información para {isEditing ? 'actualizar' : 'crear'} tu receta.</p>
      </header>

      {success && <Alerta tipo="success">{success}</Alerta>}
      {error && <Alerta tipo="error">{error}</Alerta>}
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
