import { useEffect, useState } from 'react';
import productoServicio from '@/features/recetario/services/productoService';

const useProductos = () => {
  const [productos, setProductos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    const cargarProductos = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await productoServicio.obtenerProductos();
                if (!Array.isArray(data)) throw new Error('Respuesta inválida del catálogo');

        if (activo) setProductos(data);
      } catch {
        if (activo) setError('No fue posible cargar el catálogo de productos.');
      } finally {
        if (activo) setIsLoading(false);
      }
    };

    cargarProductos();

    return () => {
      activo = false;
    };
  }, []);

  const empty = !isLoading && !error && productos.length === 0;

  return { productos, isLoading, error, empty };
};

export default useProductos;
