import { useEffect, useState } from 'react'
import { recetaServicio } from '@/features/recetario/services/recetaService.js'

function useRecetaDetalle(id) {
  const [resultadoActual, setResultadoActual] = useState({
    id: null,
    receta: null,
    isLoading: true,
    error: null,
    empty: false,
  })

  useEffect(() => {
    let active = true

    if (!id) return () => {
      active = false
    }

    recetaServicio
      .buscarPorId(id)
      .then((resultado) => {
        if (!active) return

        const estaVacia =
          resultado == null ||
          (typeof resultado === 'string' && resultado.trim() === '') ||
          (Array.isArray(resultado) && resultado.length === 0) ||
          (typeof resultado === 'object' && Object.keys(resultado).length === 0)

        setResultadoActual({
          id,
          receta: estaVacia ? null : resultado,
          isLoading: false,
          error: null,
          empty: estaVacia,
        })
      })
      .catch((errorDeCarga) => {
        if (!active) return

        setResultadoActual({
          id,
          receta: null,
          isLoading: false,
          error: errorDeCarga,
          empty: false,
        })
      })

    return () => {
      active = false
    }
  }, [id])

  if (!id) return { receta: null, isLoading: false, error: null, empty: true }
  if (resultadoActual.id !== id) {
    return { receta: null, isLoading: true, error: null, empty: false }
  }

  return {
    receta: resultadoActual.receta,
    isLoading: resultadoActual.isLoading,
    error: resultadoActual.error,
    empty: resultadoActual.empty,
  }
}

export default useRecetaDetalle
