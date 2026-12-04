import axiosClient from '@/core/api/axiosClient'
import { validarEstado } from '@/features/recetario/utils/validarEstado'
import { recetas as recetasLocales } from '@/features/recetario/services/recetas'

function validarDatosJson(data) {
  if (typeof data === 'string') {
    try {
      return JSON.parse(data)
    } catch {
      return null
    }
  }

  if (data === null || typeof data !== 'object') return null
  return data
}

function obtenerLista(data, propiedad = 'recetas') {
  const datos = validarDatosJson(data)
  if (Array.isArray(datos)) return datos
  if (Array.isArray(datos?.[propiedad])) return datos[propiedad]
  return null
}

function buscarRecetaLocal(id) {
  return recetasLocales.find((receta) => String(receta.id) === String(id)) ?? null
}

function esObjetoRecetaValido(receta) {
  return (
    receta !== null &&
    typeof receta === 'object' &&
    !Array.isArray(receta) &&
    ('id' in receta || 'nombreReceta' in receta || 'titulo' in receta)
  )
}

async function buscarRecetaPorId(id) {
  try {
    const response = await axiosClient.get(
      `/recetas/${encodeURIComponent(id)}`,
    )
    const receta = validarDatosJson(response.data)
    if (esObjetoRecetaValido(receta)) return receta
  } catch {
    return buscarRecetaLocal(id)
  }

  return buscarRecetaLocal(id)
}

export const recetaServicio = {
  async listarTodas(params = {}) {
    try {
      const response = await axiosClient.get('/recetas', { params })
      return obtenerLista(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async buscarPorTexto(termino = '', params = {}) {
    const consulta = String(termino).trim()
    const queryParams = {
      ...params,
      ...(consulta
        ? { busqueda: consulta, q: consulta, search: consulta }
        : {}),
    }

    try {
      const response = await axiosClient.get('/recetas', { params: queryParams })
      return obtenerLista(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async obtenerRecetas(params = {}) {
    try {
      const response = await axiosClient.get('/recetas', { params })
      return obtenerLista(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async buscarPorId(id) {
    return buscarRecetaPorId(id)
  },

  async obtenerReceta(id) {
    return buscarRecetaPorId(id)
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
    const response = await axiosClient.put(
      `/recetas/${encodeURIComponent(id)}`,
      receta,
    )
    return response.data
  },

  async obtenerIngredientesPorReceta(id) {
    try {
      const response = await axiosClient.get(
        `/recetas/${encodeURIComponent(id)}/ingredientes`,
      )
      const ingredientes = obtenerLista(response.data, 'ingredientes')
      if (ingredientes) return ingredientes
    } catch {
      // Si falla el endpoint dedicado, se consulta la receta local o remota.
    }

    const receta = await buscarRecetaPorId(id)
    return Array.isArray(receta?.ingredientes) ? receta.ingredientes : []
  },

  async obtenerPasosPorReceta(id) {
    try {
      const response = await axiosClient.get(
        `/recetas/${encodeURIComponent(id)}/pasos`,
      )
      const pasos = obtenerLista(response.data, 'pasos')
      if (pasos) return pasos
    } catch {
      // Si falla el endpoint dedicado, se consulta la receta local o remota.
    }

    const receta = await buscarRecetaPorId(id)
    const pasos =
      receta?.pasosPreparacion ?? receta?.pasos ?? receta?.instrucciones
    return Array.isArray(pasos) ? pasos : []
  },
}

export default recetaServicio