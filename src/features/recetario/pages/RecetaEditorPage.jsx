import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Alerta from '@/features/recetario/components/Alerta/Alerta'
import EditorIngredientes from '@/features/recetario/components/EditorIngredientes/EditorIngredientes'
import EditorPasos from '@/features/recetario/components/EditorPasos/EditorPasos'
import RecetaFormulario from '@/features/recetario/components/RecetaFormulario/RecetaFormulario'
import usePrecargaIngredientes from '@/features/recetario/hooks/usePrecargaIngredientes'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import { construirRecetaConIngredientes } from '@/features/recetario/utils/construirRecetaConIngredientes'
import { construirPasosNumerados } from '@/features/recetario/utils/ordenarPasos'
import styles from './RecetaEditorPage.module.css'

function RecetaEditorPage() {
  const { id } = useParams()
  const { receta, isLoading, error, success, cargarReceta, guardarReceta } = useRecetaEditor()
  const [pasos, setPasos] = useState([''])
  const [pasosFinales, setPasosFinales] = useState(null)
  const [ingredientes, setIngredientes] = useState([])
  const isEditing = Boolean(id)
  const navigate = useNavigate()
  const precarga = usePrecargaIngredientes(id, setIngredientes)

  useEffect(() => {
    if (id) cargarReceta(id)
  }, [id, cargarReceta])

  async function handleSubmit(datos) {
    const guardado = await guardarReceta(construirRecetaConIngredientes(datos, ingredientes), id)
    if (guardado && isEditing) navigate(`/recetas/${id}`)
    if (guardado && !isEditing) setIngredientes([])
  }

  function guardarPreparacion(event) {
    event.preventDefault()
    setPasosFinales(construirPasosNumerados(pasos))
  }

  function actualizarPasos(nuevosPasos) {
    setPasos(nuevosPasos)
    setPasosFinales(null)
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
          submitLabel={isEditing ? 'Guardar cambios' : undefined}
        />
      )}

      <EditorIngredientes ingredientes={ingredientes} setIngredientes={setIngredientes} precarga={precarga} />
      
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
