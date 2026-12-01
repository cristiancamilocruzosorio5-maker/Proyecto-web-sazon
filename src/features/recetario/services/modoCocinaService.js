import axiosClient from '@/core/api/axiosClient'

export const modoCocinaService = {
  async buscarPorId(id) {
    try {
      const response = await axiosClient.get(`/recetas/${encodeURIComponent(id)}`)
      return response.data
    } catch (error) {
      console.error('Error consultando receta para modo cocina', error)
      throw error
    }
  },
}
