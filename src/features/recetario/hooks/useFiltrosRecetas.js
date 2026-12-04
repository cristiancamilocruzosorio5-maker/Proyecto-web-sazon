import { useEffect, useMemo, useState } from 'react';
import { recetaServicio } from '@/features/recetario/services/recetaService';
import { normalizarTexto } from '@/features/recetario/utils/stringNormalizer';

function obtenerMinutosReceta(receta) {
  const valor =
    receta.tiempoPreparacion ??
    receta.tiempoMinutos ??
    receta.duracionMinutos ??
    receta.tiempo ??
    '';

  if (typeof valor === 'number') {
    return valor;
  }

  const coincideNumero = String(valor).match(/\d+/);
  return coincideNumero ? Number(coincideNumero[0]) : null;
}

export function useFiltrosRecetas() {
  const [recetas, setRecetas] = useState([]);
  const [filtros, setFiltros] = useState({
    tiempo: '',
    dificultad: '',
    momentoDia: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarRecetas() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await recetaServicio.listarTodas();
        if (!activo) return;

        const lista = Array.isArray(data)
          ? data
          : Array.isArray(data?.recetas)
            ? data.recetas
            : [];

        setRecetas(lista);
      } catch (err) {
        if (!activo) return;
        setError(err?.message || 'No se pudieron cargar las recetas.');
      } finally {
        if (activo) {
          setIsLoading(false);
        }
      }
    }

    cargarRecetas();

    return () => {
      activo = false;
    };
  }, []);

  const recetasFiltradas = useMemo(() => {
    const limiteTiempo = filtros.tiempo ? Number(filtros.tiempo) : null;
    const dificultadSeleccionada = normalizarTexto(filtros.dificultad);
    const momentoSeleccionado = normalizarTexto(filtros.momentoDia);

    return recetas.filter((receta) => {
      if (limiteTiempo) {
        const minutos = obtenerMinutosReceta(receta);
        if (minutos === null || minutos > limiteTiempo) {
          return false;
        }
      }

      if (dificultadSeleccionada) {
        const dificultadReceta = normalizarTexto(
          receta.dificultad ?? receta.nivelDificultad ?? ''
        );
        if (dificultadReceta !== dificultadSeleccionada) {
          return false;
        }
      }

      if (momentoSeleccionado) {
        const momentoReceta = normalizarTexto(
          receta.momentoDia ?? receta.momentoDelDia ?? receta.momento ?? ''
        );
        if (momentoReceta !== momentoSeleccionado) {
          return false;
        }
      }

      return true;
    });
  }, [recetas, filtros]);

  const empty = !isLoading && !error && recetasFiltradas.length === 0;

  function actualizarFiltro(campo, valor) {
    setFiltros((estadoAnterior) => ({
      ...estadoAnterior,
      [campo]: valor,
    }));
  }

  function limpiarFiltros() {
    setFiltros({
      tiempo: '',
      dificultad: '',
      momentoDia: '',
    });
  }

  return {
    recetas: recetasFiltradas,
    filtros,
    actualizarFiltro,
    limpiarFiltros,
    isLoading,
    error,
    empty,
  };
}