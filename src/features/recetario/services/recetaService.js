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

  return data !== null && typeof data === 'object' ? data : null
}

function esObjetoRecetaValido(data) {
  return (
    data !== null &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    ('id' in data || 'nombreReceta' in data || 'titulo' in data)
  )
}

function obtenerListaRecetas(data) {
  const datos = validarDatosJson(data)
  if (Array.isArray(datos)) return datos
  if (Array.isArray(datos?.recetas)) return datos.recetas
  return null
}

function obtenerLista(data, propiedad) {
  const datos = validarDatosJson(data)
  if (Array.isArray(datos)) return datos
  if (Array.isArray(datos?.[propiedad])) return datos[propiedad]
  return null
}

function buscarRecetaLocal(id) {
  return recetasLocales.find((receta) => String(receta.id) === String(id)) ?? null
}

async function buscarRecetaPorId(id) {
  try {
    const response = await axiosClient.get(
      `/recetas/${encodeURIComponent(id)}`,
    )
    const receta = validarDatosJson(response.data)
    if (esObjetoRecetaValido(receta)) return receta
  } catch {
    // El respaldo local permite consultar recetas sin un servidor API activo.
  }

  return buscarRecetaLocal(id)
}

export const recetaServicio = {
  async listarTodas(params = {}) {
    try {
      const response = await axiosClient.get('/recetas', { params })
      return obtenerListaRecetas(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async buscarPorTexto(termino = '', params = {}) {
    const consulta = String(termino).trim()
    const queryParams = {
      ...params,
      ...(consulta ? { q: consulta, search: consulta } : {}),
    }

    try {
      const response = await axiosClient.get('/recetas', {
        params: queryParams,
      })
      return obtenerListaRecetas(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
  },

  async buscarPorId(id) {
    return buscarRecetaPorId(id)
  },

  async obtenerRecetas(params = {}) {
    try {
      const response = await axiosClient.get('/recetas', { params })
      return obtenerListaRecetas(response.data) ?? recetasLocales
    } catch {
      return recetasLocales
    }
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
      // Si el endpoint dedicado no responde, se consulta la receta.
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
      // Si el endpoint dedicado no responde, se consulta la receta.
    }

    const receta = await buscarRecetaPorId(id)
    const pasos =
      receta?.pasosPreparacion ?? receta?.pasos ?? receta?.instrucciones
    return Array.isArray(pasos) ? pasos : []
  },
}

export default recetaServicio
