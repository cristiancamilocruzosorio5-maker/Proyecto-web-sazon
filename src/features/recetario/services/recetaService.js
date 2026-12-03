import axiosClient from '@/core/api/axiosClient';
import { validarEstado } from '@/features/recetario/utils/validarEstado';

export const recetaServicio = {
  async listarTodas(params = {}) {
    const response = await axiosClient.get('/recetas', { params });
    return response.data;
  },

  async buscarPorTexto(termino = '', params = {}) {
    const consulta = String(termino).trim();
    const queryParams = {
      ...params,
      ...(consulta ? { q: consulta, search: consulta } : {}),
    };
    const response = await axiosClient.get('/recetas', { params: queryParams });
    return response.data;
  },

  async obtenerRecetas(params = {}) {
    const response = await axiosClient.get('/recetas', { params });
    return response.data;
  },

  async obtenerReceta(id) {
    const response = await axiosClient.get(`/recetas/${id}`);
    return response.data;
  },

  async crearReceta(receta) {
    if (!validarEstado(receta.estado)) {
      throw new Error('El estado de la receta no es válido.');
    }
    const response = await axiosClient.post('/recetas', receta);
    return response.data;
  },

  async actualizarReceta(id, receta) {
    if (!validarEstado(receta.estado)) {
      throw new Error('El estado de la receta no es válido.');
    }
    const response = await axiosClient.put(`/recetas/${id}`, receta);
    return response.data;
  },
};