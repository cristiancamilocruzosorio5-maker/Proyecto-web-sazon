import { useCallback, useState } from 'react'
import { recetaServicio } from '@/features/recetario/services/recetaService'

function useRecetaEditor() {
  const [receta, setReceta] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const cargarReceta = useCallback(async (id) => {
    setIsLoading(true)
    setError('')

    try {
      const data = await recetaServicio.obtenerReceta(id)
      setReceta(data)
      return true
    } catch {
      setError('No fue posible cargar la receta.')
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  const guardarReceta = useCallback(async (datos, id) => {
    setIsLoading(true)
    setError('')

    try {
      const data = id
        ? await recetaServicio.actualizarReceta(id, datos)
        : await recetaServicio.crearReceta(datos)
      setReceta(data)
      return true
    } catch {
      setError('No fue posible guardar la receta. Inténtalo de nuevo.')
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { receta, isLoading, error, cargarReceta, guardarReceta }
}

export default useRecetaEditor
