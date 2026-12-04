import { useEffect, useMemo, useState } from 'react';
import { recetaServicio } from '@/features/recetario/services/recetaService';
import { normalizarTexto } from '@/features/recetario/utils/stringNormalizer';

export function useBuscadorRecetas(delayMs = 300) {
  const [termino, setTermino] = useState('');
  const [terminoDebounced, setTerminoDebounced] = useState('');
  const [recetas, setRecetas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTerminoDebounced(termino);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [termino, delayMs]);

  useEffect(() => {
    let activo = true;

    async function ejecutarBusqueda() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await recetaServicio.buscarPorTexto(terminoDebounced);
        if (!activo) return;

        const lista = Array.isArray(data)
          ? data
          : Array.isArray(data?.recetas)
            ? data.recetas
            : [];

        setRecetas(lista);
      } catch (err) {
        if (!activo) return;
        setError(err?.message || 'No se pudieron buscar las recetas.');
      } finally {
        if (activo) {
          setIsLoading(false);
        }
      }
    }

    ejecutarBusqueda();

    return () => {
      activo = false;
    };
  }, [terminoDebounced]);

  const recetasFiltradas = useMemo(() => {
    const consultaNormalizada = normalizarTexto(terminoDebounced);
    if (!consultaNormalizada) {
      return recetas;
    }

    return recetas.filter((receta) => {
      const campos = [
        receta.titulo,
        receta.nombre,
        receta.descripcion,
        receta.dificultad,
        receta.momentoDia ?? receta.momento,
      ];

      return campos.some((campo) =>
        normalizarTexto(campo ?? '').includes(consultaNormalizada)
      );
    });
  }, [recetas, terminoDebounced]);

  const empty = !isLoading && !error && recetasFiltradas.length === 0;

  return {
    termino,
    setTermino,
    recetas: recetasFiltradas,
    isLoading,
    error,
    empty,
  };
}