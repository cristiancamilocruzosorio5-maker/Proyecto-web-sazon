import axiosClient from '@/core/api/axiosClient'

async function solicitar(config) {
  const response = await axiosClient.request(config)
  return response.data
}

export const recetaServicio = {
  async buscarPorId(id) {
    try {
      return await solicitar({
        method: 'get',
        url: `/recetario/${encodeURIComponent(id)}`,
      })
    } catch (error) {
      console.error('Error consultando receta', error)
      throw error
    }
  },
  async crear(receta) {
    try {
      return await solicitar({
        method: 'post',
        url: '/recetario',
        data: receta,
      })
    } catch (error) {
      console.error('Error creando receta', error)
      throw error
    }
  },
  async listar(params = {}) {
    try {
      return await solicitar({
        method: 'get',
        url: '/recetario',
        params,
      })
    } catch (error) {
      console.error('Error consultando recetario', error)
      throw error
    }
  },
}

export const recetaService = recetaServicio
