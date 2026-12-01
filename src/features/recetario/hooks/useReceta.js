import { useEffect, useState } from 'react'
import { modoCocinaService } from '@/features/recetario/services/modoCocinaService'

function useReceta(id) {
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    let isActive = true

    if (id) {
      modoCocinaService
        .buscarPorId(id)
        .then((data) => {
          if (!isActive) return
          setResultado({ id, receta: data, error: null, empty: !data })
        })
        .catch((requestError) => {
          if (!isActive) return
          setResultado({
            id,
            receta: null,
            error:
              requestError instanceof Error
                ? requestError.message
                : 'No fue posible cargar la receta.',
            empty: false,
          })
        })
    }

    return () => {
      isActive = false
    }
  }, [id])

  const resultadoActual = resultado?.id === id ? resultado : null
  return {
    receta: resultadoActual?.receta || null,
    isLoading: Boolean(id) && !resultadoActual,
    error: resultadoActual?.error || null,
    empty: id ? Boolean(resultadoActual?.empty) : true,
  }
}

export default useReceta