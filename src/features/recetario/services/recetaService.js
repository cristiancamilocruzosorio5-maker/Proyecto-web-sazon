import axiosClient from '@/core/api/axiosClient'
import { recetas as recetasLocales } from '@/features/recetario/services/recetas'

function validarDatosJson(data) {
  if (typeof data === 'string') {
    try {
      return JSON.parse(data)
    } catch {
      return null
    }
  }

  if (data === null || typeof data !== 'object') {
    return null
  }

  return data
}

function obtenerLista(data) {
  const datos = validarDatosJson(data)
  if (Array.isArray(datos)) return datos
  if (Array.isArray(datos?.recetas)) return datos.recetas
  return null
}

function obtenerValorLista(data, propiedad) {
  const datos = validarDatosJson(data)
  if (Array.isArray(datos)) return datos
  if (Array.isArray(datos?.[propiedad])) return datos[propiedad]
  return null
}

function buscarRecetaLocal(id) {
  return recetasLocales.find((receta) => String(receta.id) === String(id)) ?? null
}

export const recetaServicio = {
  async listarTodas() {
    try {
      const response = await axiosClient.get('/recetas')
      return obtenerLista(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async buscarPorTexto(texto) {
    try {
      const response = await axiosClient.get('/recetas', {
        params: { busqueda: texto },
      })
      return obtenerLista(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async obtenerRecetas() {
    try {
      const response = await axiosClient.get('/recetas')
      return obtenerLista(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async buscarPorId(id) {
    try {
      const response = await axiosClient.get(`/recetas/${encodeURIComponent(id)}`)
      const receta = validarDatosJson(response.data)
      return receta && !Array.isArray(receta) ? receta : buscarRecetaLocal(id)
    } catch {
      return buscarRecetaLocal(id)
    }
  },

  async obtenerReceta(id) {
    return this.buscarPorId(id)
  },

  async crearReceta(receta) {
    const response = await axiosClient.post('/recetas', receta)
    return response.data
  },

  async actualizarReceta(id, receta) {
    const response = await axiosClient.put(`/recetas/${encodeURIComponent(id)}`, receta)
    return response.data
  },

  async obtenerIngredientesPorReceta(id) {
    try {
      const response = await axiosClient.get(
        `/recetas/${encodeURIComponent(id)}/ingredientes`,
      )
      const ingredientes = obtenerValorLista(response.data, 'ingredientes')
      if (ingredientes) return ingredientes
    } catch {
      // The recipe endpoint remains the local-compatible source of ingredients.
    }

    const receta = await this.buscarPorId(id)
    return Array.isArray(receta?.ingredientes) ? receta.ingredientes : []
  },

  async obtenerPasosPorReceta(id) {
    try {
      const response = await axiosClient.get(
        `/recetas/${encodeURIComponent(id)}/pasos`,
      )
      const pasos = obtenerValorLista(response.data, 'pasos')
      if (pasos) return pasos
    } catch {
      // The recipe endpoint remains the local-compatible source of preparation steps.
    }

    const receta = await this.buscarPorId(id)
    const pasos = receta?.pasosPreparacion ?? receta?.pasos ?? receta?.instrucciones
    return Array.isArray(pasos) ? pasos : []
  },
}

export default recetaServicio
