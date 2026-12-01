import { useState } from 'react'
import { recetaServicio } from '@/features/recetario/services/recetaService'

function useCrearReceta() {
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)

  async function guardarReceta(receta) {
    setIsSaving(true)
    setError(null)

    try {
      const recetaCreada = await recetaServicio.crear(receta)
      return { receta: recetaCreada, error: null }
    } catch (requestError) {
      const mensaje =
        requestError instanceof Error ? requestError.message : 'No fue posible guardar la receta.'
      setError(mensaje)
      return { receta: null, error: mensaje }
    } finally {
      setIsSaving(false)
    }
  }

  return { guardarReceta, isSaving, error }
}

export default useCrearReceta
