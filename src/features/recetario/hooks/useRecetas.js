import { useCallback, useEffect, useState } from 'react';
import { recetaServicio } from '../services/recetaService';

export function useRecetas() {
  const [recetas, setRecetas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarRecetas = useCallback(async (signal) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await recetaServicio.listarTodas();
      if (signal?.aborted) return;

      const lista = Array.isArray(data) ? data : [];
      setRecetas(lista);
    } catch (err) {
      if (signal?.aborted) return;
      setError(err?.message || 'No fue posible cargar las recetas.');
      setRecetas([]);
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    cargarRecetas(controller.signal);

    return () => controller.abort();
  }, [cargarRecetas]);

  const empty = !isLoading && !error && recetas.length === 0;

  return {
    recetas,
    isLoading,
    error,
    empty,
    recargar: () => cargarRecetas(),
  };
}