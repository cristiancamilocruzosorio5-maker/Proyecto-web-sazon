import RecetaFiltros from '../components/RecetaFiltros/RecetaFiltros';
import RecetaGaleria from '../components/RecetaGaleria/RecetaGaleria';
import { useFiltrosRecetas } from '../hooks/useFiltrosRecetas';
import styles from './RecetasPage.module.css';

export default function RecetasPage() {
  const {
    recetas,
    filtros,
    actualizarFiltro,
    limpiarFiltros,
    isLoading,
    error,
    empty,
  } = useFiltrosRecetas();

  return (
    <section className={styles.pagina} aria-labelledby="titulo-recetas">
      <h1 id="titulo-recetas" className={styles.encabezado}>
        Recetas
      </h1>

      <RecetaFiltros
        filtros={filtros}
        onChangeFiltro={actualizarFiltro}
        onLimpiar={limpiarFiltros}
      />

      <RecetaGaleria
        recetas={recetas}
        isLoading={isLoading}
        error={error}
        empty={empty}
      />
    </section>
  );
}