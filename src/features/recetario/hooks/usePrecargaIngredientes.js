import { useEffect, useState } from 'react';
import { recetaServicio } from '@/features/recetario/services/recetaService';

const usePrecargaIngredientes = (id, setIngredientes) => {
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const [error, setError] = useState(null);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    if (!id) return undefined;

    let activo = true;

    recetaServicio
      .obtenerReceta(id)
      .then((receta) => {
        if (!activo) return;
        const lista = Array.isArray(receta?.ingredientes)
          ? receta.ingredientes
              .filter((item) => item && item.productoId)
              .map((item) => ({ ...item, productoId: String(item.productoId) }))
          : [];
        setIngredientes(lista);
        setEmpty(lista.length === 0);
      })
      .catch(() => {
        if (activo) setError('No fue posible cargar los ingredientes de la receta.');
      })
      .finally(() => {
        if (activo) setIsLoading(false);
      });

    return () => {
      activo = false;
    };
  }, [id, setIngredientes]);

  return { isLoading, error, empty };
};

export default usePrecargaIngredientes;
