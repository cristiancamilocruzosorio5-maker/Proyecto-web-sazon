import { useEffect, useState } from 'react'
import { recetaServicio } from '@/features/recetario/services/recetaService'

function obtenerNumeroPaso(paso, indice) {
  const numero =
    paso?.numeroPaso ?? paso?.orden ?? paso?.numero ?? paso?.pasoNumero ?? indice + 1
  const numeroNormalizado = Number(numero)
  return Number.isFinite(numeroNormalizado) && numeroNormalizado > 0
    ? numeroNormalizado
    : indice + 1
}

function normalizarYOrdenarPasos(pasos) {
  return pasos
    .map((paso, indice) => {
      if (typeof paso === 'string' || typeof paso === 'number') {
        return {
          valor: {
            id: `paso-${indice + 1}`,
            numeroPaso: indice + 1,
            descripcion: String(paso).trim(),
          },
          indiceOriginal: indice,
        }
      }

      return {
        valor: {
          ...paso,
          numeroPaso: obtenerNumeroPaso(paso, indice),
          descripcion: String(
            paso?.descripcion ?? paso?.instruccion ?? paso?.texto ?? '',
          ).trim(),
        },
        indiceOriginal: indice,
      }
    })
    .filter(({ valor }) => valor.descripcion !== '')
    .sort(
      (pasoA, pasoB) =>
        pasoA.valor.numeroPaso - pasoB.valor.numeroPaso ||
        pasoA.indiceOriginal - pasoB.indiceOriginal,
    )
    .map(({ valor }) => valor)
}

function usePasosReceta(recetaId) {
  const [resultadoActual, setResultadoActual] = useState({
    recetaId: null,
    pasos: [],
    isLoading: true,
    error: null,
    empty: false,
  })

  useEffect(() => {
    let active = true

    if (!recetaId) {
      return () => {
        active = false
      }
    }

    recetaServicio
      .obtenerPasosPorReceta(recetaId)
      .then((resultado) => {
        if (!active) return

        const listaPasos = Array.isArray(resultado)
          ? resultado
          : resultado?.pasos
        if (!Array.isArray(listaPasos)) {
          throw new Error('La respuesta de pasos tiene un formato inválido.')
        }

        const pasos = normalizarYOrdenarPasos(listaPasos)
        setResultadoActual({
          recetaId,
          pasos,
          isLoading: false,
          error: null,
          empty: pasos.length === 0,
        })
      })
      .catch((errorDeCarga) => {
        if (!active) return

        setResultadoActual({
          recetaId,
          pasos: [],
          isLoading: false,
          error: errorDeCarga,
          empty: false,
        })
      })

    return () => {
      active = false
    }
  }, [recetaId])

  if (!recetaId) {
    return { pasos: [], isLoading: false, error: null, empty: true }
  }

  if (resultadoActual.recetaId !== recetaId) {
    return { pasos: [], isLoading: true, error: null, empty: false }
  }

  return {
    pasos: resultadoActual.pasos,
    isLoading: resultadoActual.isLoading,
    error: resultadoActual.error,
    empty: resultadoActual.empty,
  }
}

export default usePasosReceta