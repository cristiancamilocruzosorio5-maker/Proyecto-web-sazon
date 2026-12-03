import axiosClient from '@/core/api/axiosClient.js'

export const recetaServicio = {
  async buscarPorId(id) {
    const response = await axiosClient.get(`/recetas/${id}`)
    return response.data
  },
}
