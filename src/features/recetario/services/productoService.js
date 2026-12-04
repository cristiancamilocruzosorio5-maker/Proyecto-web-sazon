import axiosClient from '@/core/api/axiosClient'

function validarDatosJson(data) {
  let datos = data

  if (typeof datos === 'string') {
    try {
      datos = JSON.parse(datos)
    } catch {
      return null
    }
  }

  if (datos === null || typeof datos !== 'object') {
    return null
  }

  return datos
}

const RECURSO = '/productos'

export const productoServicio = {
  async obtenerProductos() {
    try {
      const response = await axiosClient.get(RECURSO)
      const datos = validarDatosJson(response.data)
      if (Array.isArray(datos)) return datos
      return Array.isArray(datos?.productos) ? datos.productos : []
    } catch {
      return []
    }
  },

  async buscarProductoPorId(id) {
    try {
      const response = await axiosClient.get(`${RECURSO}/${encodeURIComponent(id)}`)
      const datos = validarDatosJson(response.data)
      return datos?.producto ?? datos
    } catch {
      return null
    }
  },
}

export default productoServicio
