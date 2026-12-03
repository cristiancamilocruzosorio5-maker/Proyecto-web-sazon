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

export const productoServicio = {
  async obtenerProductos() {
    try {
      const response = await axiosClient.get('/productos')
      const datos = validarDatosJson(response.data)
      return Array.isArray(datos) ? datos : []
    } catch {
      return []
    }
  },

  async buscarProductoPorId(id) {
    try {
      const response = await axiosClient.get(`/productos/${encodeURIComponent(id)}`)
      return validarDatosJson(response.data)
    } catch {
      return null
    }
  },
}

export default productoServicio
