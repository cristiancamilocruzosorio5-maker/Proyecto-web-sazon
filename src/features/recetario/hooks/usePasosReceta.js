import { useEffect, useState } from 'react'
import { recetaServicio } from '@/features/recetario/services/recetaService'

function obtenerNumeroPaso(paso, indice) {
  if (typeof paso === 'string' || typeof paso === 'number') {
    const numero = Number(paso)
    return Number.isFinite(numero) ? numero : indice + 1
  }

  const numero = Number(
    paso?.numeroPaso ?? paso?.orden ?? paso?.numero ?? paso?.pasoNumero,
  )
  return Number.isFinite(numero) && numero > 0 ? numero : indice + 1
}

function normalizarPaso(paso, indice) {
  if (typeof paso === 'string' || typeof paso === 'number') {
    return {
      numeroPaso: indice + 1,
      descripcion: String(paso),
    }
  }

  return {
    numeroPaso: obtenerNumeroPaso(paso, indice),
    descripcion: String(
      paso?.descripcion ??
        paso?.instruccion ??
        paso?.texto ??
        'Paso sin descripción',
    ),
  }
}

function ordenarPasos(pasos) {
  return pasos
    .map((paso, indice) => ({
      ...normalizarPaso(paso, indice),
      indiceOriginal: indice,
    }))
    .sort(
      (pasoA, pasoB) =>
        pasoA.numeroPaso - pasoB.numeroPaso ||
        pasoA.indiceOriginal - pasoB.indiceOriginal,
    )
    .map(({ numeroPaso, descripcion }) => ({ numeroPaso, descripcion }))
}

function usePasosReceta(id) {
  const [resultado, setResultado] = useState({
    id: null,
    pasos: [],
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    let activo = true

    if (!id) return () => {
      activo = false
    }

    recetaServicio
      .obtenerPasosPorReceta(id)
      .then((datos) => {
        if (!activo) return

        const lista = Array.isArray(datos)
          ? ordenarPasos([...datos])
          : []
        setResultado({ id, pasos: lista, isLoading: false, error: null })
      })
      .catch((errorDeCarga) => {
        if (!activo) return
        setResultado({
          id,
          pasos: [],
          isLoading: false,
          error: errorDeCarga,
        })
      })

    return () => {
      activo = false
    }
  }, [id])

  if (!id) {
    return { pasos: [], isLoading: false, error: null, empty: true }
  }

  if (resultado.id !== id) {
    return { pasos: [], isLoading: true, error: null, empty: false }
  }

  return {
    pasos: resultado.pasos,
    isLoading: resultado.isLoading,
    error: resultado.error,
    empty: !resultado.isLoading && !resultado.error && resultado.pasos.length === 0,
  }
}

export default usePasosReceta
