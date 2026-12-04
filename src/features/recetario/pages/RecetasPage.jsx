import { useMemo } from 'react';
import RecetaBuscador from '../components/RecetaBuscador/RecetaBuscador';
import RecetaFiltros from '../components/RecetaFiltros/RecetaFiltros';
import RecetaGaleria from '../components/RecetaGaleria/RecetaGaleria';
import { useBuscadorRecetas } from '../hooks/useBuscadorRecetas';
import { useFiltrosRecetas } from '../hooks/useFiltrosRecetas';
import { normalizarTexto } from '../utils/stringNormalizer';
import styles from './RecetasPage.module.css';

export default function RecetasPage() {
  const {
    termino,
    setTermino,
    recetas: recetasBuscadas,
    isLoading: isLoadingBusqueda,
    error: errorBusqueda,
  } = useBuscadorRecetas();

  const {
    filtros,
    actualizarFiltro,
    limpiarFiltros,
    isLoading: isLoadingFiltros,
    error: errorFiltros,
  } = useFiltrosRecetas();

  const recetasCombinadas = useMemo(() => {
    const dificultadSeleccionada = normalizarTexto(filtros.dificultad);
    const momentoSeleccionado = normalizarTexto(filtros.momentoDia);
    const limiteTiempo = filtros.tiempo ? Number(filtros.tiempo) : null;

    return recetasBuscadas.filter((receta) => {
      if (limiteTiempo) {
        const valorTiempo =
          receta.tiempoPreparacion ??
          receta.tiempoMinutos ??
          receta.duracionMinutos ??
          receta.tiempo ??
          '';
        const coincidencia = String(valorTiempo).match(/\d+/);
        const minutos =
          typeof valorTiempo === 'number'
            ? valorTiempo
            : coincidencia
              ? Number(coincidencia[0])
              : null;

        if (minutos === null || minutos > limiteTiempo) {
          return false;
        }
      }

      if (dificultadSeleccionada) {
        const difReceta = normalizarTexto(
          receta.dificultad ?? receta.nivelDificultad ?? ''
        );
        if (difReceta !== dificultadSeleccionada) {
          return false;
        }
      }

      if (momentoSeleccionado) {
        const momReceta = normalizarTexto(
          receta.momentoDia ?? receta.momentoDelDia ?? receta.momento ?? ''
        );
        if (momReceta !== momentoSeleccionado) {
          return false;
        }
      }

      return true;
    });
  }, [recetasBuscadas, filtros]);

  const isLoading = isLoadingBusqueda || isLoadingFiltros;
  const error = errorBusqueda || errorFiltros;
  const empty = !isLoading && !error && recetasCombinadas.length === 0;

  return (
    <section className={styles.pagina} aria-labelledby="titulo-recetas">
      <h1 id="titulo-recetas" className={styles.encabezado}>
        Recetas
      </h1>

      <RecetaBuscador termino={termino} onChangeTermino={setTermino} />

      <RecetaFiltros
        filtros={filtros}
        onChangeFiltro={actualizarFiltro}
        onLimpiar={limpiarFiltros}
      />

      <RecetaGaleria
        recetas={recetasCombinadas}
        isLoading={isLoading}
        error={error}
        empty={empty}
      />
    </section>
  );
}