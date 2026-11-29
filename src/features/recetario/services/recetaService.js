import axiosClient from '@/core/api/axiosClient'

export const recetaServicio = {
  async obtenerReceta(id) {
    const response = await axiosClient.get(`/recetas/${id}`)
    return response.data
  },

  async crearReceta(receta) {
    const response = await axiosClient.post('/recetas', receta)
    return response.data
  },

  async actualizarReceta(id, receta) {
    const response = await axiosClient.put(`/recetas/${id}`, receta)
    return response.data
  },
}
