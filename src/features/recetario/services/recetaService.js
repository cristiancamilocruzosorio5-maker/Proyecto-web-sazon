import axiosClient from '@/core/api/axiosClient';
import { validarEstado } from '@/features/recetario/utils/validarEstado';
import { recetas as recetasLocales } from '@/features/recetario/services/recetas';

function esObjetoRecetaValido(data) {
  return (
    data !== null &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    ('id' in data || 'nombreReceta' in data || 'titulo' in data)
  );
}

export const recetaServicio = {
  async listarTodas(params = {}) {
    try {
      const response = await axiosClient.get('/recetas', { params });
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if (Array.isArray(response.data?.recetas)) {
        return response.data.recetas;
      }
    } catch {
      
    }
    return recetasLocales;
  },

  async buscarPorTexto(termino = '', params = {}) {
    const consulta = String(termino).trim();
    const queryParams = {
      ...params,
      ...(consulta ? { q: consulta, search: consulta } : {}),
    };

    try {
      const response = await axiosClient.get('/recetas', { params: queryParams });
      if (Array.isArray(response.data)) {
        return response.data;
      }
      if (Array.isArray(response.data?.recetas)) {
        return response.data.recetas;
      }
    } catch {
     
    }
    return recetasLocales;
  },

  async buscarPorId(id) {
    try {
      const response = await axiosClient.get(`/recetas/${id}`);
      if (esObjetoRecetaValido(response.data)) {
        return response.data;
      }
    } catch {
      
    }
    return recetasLocales.find((r) => String(r.id) === String(id)) ?? null;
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
    try {
      const response = await axiosClient.get('/recetas', { params });
      if (Array.isArray(response.data)) {
        return response.data;
      }
    } catch {
     
    }
    return recetasLocales;
  },

  async obtenerReceta(id) {
    try {
      const response = await axiosClient.get(`/recetas/${id}`);
      if (esObjetoRecetaValido(response.data)) {
        return response.data;
      }
    } catch {
      
    }
    return recetasLocales.find((r) => String(r.id) === String(id)) ?? null;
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