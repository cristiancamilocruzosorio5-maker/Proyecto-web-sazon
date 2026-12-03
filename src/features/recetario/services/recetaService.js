import axiosClient from '@/core/api/axiosClient';

export const recetaServicio = {
  async listarTodas(params = {}) {
    const response = await axiosClient.get('/recetas', { params });
    return response.data;
  },
};