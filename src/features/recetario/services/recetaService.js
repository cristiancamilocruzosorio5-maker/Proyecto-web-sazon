import axiosClient from '@/core/api/axiosClient'
import { validarEstado } from '@/features/recetario/utils/validarEstado'
import { recetas as recetasLocales } from '@/features/recetario/services/recetas'

function esObjetoRecetaValido(data) {
  return data !== null && typeof data === 'object' && !Array.isArray(data) && ('id' in data || 'nombreReceta' in data || 'titulo' in data)
}

export const recetaServicio = {
  async buscarPorId(id) {
    try {
      const response = await axiosClient.get(`/recetas/${id}`)
      if (esObjetoRecetaValido(response.data)) {
        return response.data
      }
    } catch {
      // Si no hay backend activo, usa respaldo local
    }
    return recetasLocales.find((r) => String(r.id) === String(id)) ?? null
  },

  async obtenerRecetas(params = {}) {
    try {
      const response = await axiosClient.get('/recetas', { params })
      if (Array.isArray(response.data)) {
        return response.data
      }
    } catch {
      // Si no hay backend activo, usa respaldo local
    }
    return recetasLocales
  },

  async obtenerReceta(id) {
    try {
      const response = await axiosClient.get(`/recetas/${id}`)
      if (esObjetoRecetaValido(response.data)) {
        return response.data
      }
    } catch {
      // Si no hay backend activo, usa respaldo local
    }
    return recetasLocales.find((r) => String(r.id) === String(id)) ?? null
  },

  async crearReceta(receta) {
    if (!validarEstado(receta.estado)) {
      throw new Error('El estado de la receta no es válido.')
    }
    const response = await axiosClient.post('/recetas', receta)
    return response.data
  },

  async actualizarReceta(id, receta) {
    if (!validarEstado(receta.estado)) {
      throw new Error('El estado de la receta no es válido.')
    }
    const response = await axiosClient.put(`/recetas/${id}`, receta)
    return response.data
  },

  async obtenerIngredientesPorReceta(id) {
    try {
      const response = await axiosClient.get(`/recetas/${encodeURIComponent(id)}/ingredientes`)
      const datos = response.data
      const ingredientes = Array.isArray(datos) ? datos : datos?.ingredientes

      if (Array.isArray(ingredientes)) return ingredientes
    } catch {
      // Si el endpoint dedicado no responde, intenta extraer desde buscarPorId
    }

    const receta = await recetaServicio.buscarPorId(id)
    if (receta) {
      return Array.isArray(receta.ingredientes) ? receta.ingredientes : []
    }

    throw new Error('No fue posible obtener los ingredientes de la receta.')
  },

  async obtenerPasosPorReceta(id) {
    try {
      const response = await axiosClient.get(`/recetas/${encodeURIComponent(id)}/pasos`)
      const datos = response.data
      const pasos = Array.isArray(datos) ? datos : datos?.pasos

      if (Array.isArray(pasos)) return pasos
    } catch {
      // Si el endpoint dedicado no responde, intenta extraer desde buscarPorId.
    }

    const receta = await recetaServicio.buscarPorId(id)
    const pasos =
      receta?.pasosPreparacion ?? receta?.pasos ?? receta?.instrucciones

    return Array.isArray(pasos) ? pasos : []
  },
}