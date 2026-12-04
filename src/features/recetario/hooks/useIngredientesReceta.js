import { useEffect, useState } from 'react'
import { productoServicio } from '@/features/recetario/services/productoService'
import { recetaServicio } from '@/features/recetario/services/recetaService'

function obtenerListaProductos(resultado) {
  if (Array.isArray(resultado)) return resultado
  if (Array.isArray(resultado?.productos)) return resultado.productos
  return []
}

function obtenerIdProducto(ingrediente) {
  const referencia =
    ingrediente?.productoNutresa ??
    ingrediente?.producto ??
    ingrediente?.productoNutresaId ??
    ingrediente?.productoId

  if (referencia == null) return null
  if (typeof referencia === 'object') return referencia.id ?? referencia.productoId ?? null
  return referencia
}

function asociarProductos(ingredientes, productos) {
  return ingredientes.map((ingrediente) => {
    if (ingrediente == null || typeof ingrediente !== 'object') {
      return {
        nombreIngrediente: ingrediente == null ? '' : String(ingrediente),
        cantidad: null,
        unidad: null,
        productoNutresa: null,
      }
    }

    const productoEmbebido =
      typeof ingrediente?.productoNutresa === 'object'
        ? ingrediente.productoNutresa
        : typeof ingrediente?.producto === 'object'
          ? ingrediente.producto
          : null
    const productoId = obtenerIdProducto(ingrediente)
    const productoAsociado =
      productoEmbebido ??
      (productoId == null
        ? null
        : productos.find(
            (producto) =>
              String(producto.id ?? producto.productoId) === String(productoId),
          )) ??
      null

    return { ...ingrediente, productoNutresa: productoAsociado }
  })
}

function useIngredientesReceta(recetaId) {
  const [resultadoActual, setResultadoActual] = useState({
    recetaId: null,
    ingredientes: [],
    isLoading: true,
    error: null,
    empty: false,
  })

  useEffect(() => {
    let active = true

    if (!recetaId) return () => {
      active = false
    }

    Promise.all([
      recetaServicio.obtenerIngredientesPorReceta(recetaId),
      productoServicio.obtenerProductos(),
    ])
      .then(([resultadoIngredientes, resultadoProductos]) => {
        if (!active) return

        const ingredientes = Array.isArray(resultadoIngredientes)
          ? resultadoIngredientes
          : resultadoIngredientes?.ingredientes
        if (!Array.isArray(ingredientes)) {
          throw new Error('La respuesta de ingredientes tiene un formato inválido.')
        }

        const productos = obtenerListaProductos(resultadoProductos)
        const ingredientesAsociados = asociarProductos(ingredientes, productos)

        setResultadoActual({
          recetaId,
          ingredientes: ingredientesAsociados,
          isLoading: false,
          error: null,
          empty: ingredientesAsociados.length === 0,
        })
      })
      .catch((errorDeCarga) => {
        if (!active) return

        setResultadoActual({
          recetaId,
          ingredientes: [],
          isLoading: false,
          error: errorDeCarga,
          empty: false,
        })
      })

    return () => {
      active = false
    }
  }, [recetaId])

  if (!recetaId) return { ingredientes: [], isLoading: false, error: null, empty: true }
  if (resultadoActual.recetaId !== recetaId) {
    return { ingredientes: [], isLoading: true, error: null, empty: false }
  }

  return {
    ingredientes: resultadoActual.ingredientes,
    isLoading: resultadoActual.isLoading,
    error: resultadoActual.error,
    empty: resultadoActual.empty,
  }
}

export default useIngredientesReceta
