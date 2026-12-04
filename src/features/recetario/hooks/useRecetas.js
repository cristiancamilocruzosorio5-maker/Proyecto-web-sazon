import { useCallback, useEffect, useState } from 'react';
import { recetaServicio } from '../services/recetaService';

export function useRecetas() {
  const [recetas, setRecetas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarRecetas = useCallback(async (signal) => {
    const data = await recetaServicio.listarTodas();
    if (signal?.aborted) return null;
    return Array.isArray(data) ? data : [];
  }, []);

  const recargar = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      setRecetas(await cargarRecetas());
    } catch (err) {
      setError(err?.message || 'No fue posible cargar las recetas.');
      setRecetas([]);
    } finally {
      setIsLoading(false);
    }
  }, [cargarRecetas]);

  useEffect(() => {
    const controller = new AbortController();
    cargarRecetas(controller.signal)
      .then((lista) => {
        if (controller.signal.aborted) return;
        setRecetas(lista ?? []);
        setError(null);
        setIsLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err?.message || 'No fue posible cargar las recetas.');
        setRecetas([]);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [cargarRecetas]);

  const empty = !isLoading && !error && recetas.length === 0;

  return {
    recetas,
    isLoading,
    error,
    empty,
    recargar,
  };
}