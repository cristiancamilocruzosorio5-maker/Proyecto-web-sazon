import axiosClient from '@/core/api/axiosClient';

const RECURSO = '/productos';

const obtenerProductos = async () => {
  const response = await axiosClient.get(RECURSO);
  return response.data;
};

export const productoServicio = { obtenerProductos };

export default productoServicio;