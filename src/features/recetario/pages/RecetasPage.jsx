import RecetaGaleria from '../components/RecetaGaleria/RecetaGaleria';
import { useRecetas } from '../hooks/useRecetas';
import styles from './RecetasPage.module.css';

export default function RecetasPage() {
  const { recetas, isLoading, error, empty } = useRecetas();

  return (
    <section className={styles.pagina} aria-labelledby="titulo-recetas">
      <h1 id="titulo-recetas" className={styles.encabezado}>
        Recetas
      </h1>

      <RecetaGaleria
        recetas={recetas}
        isLoading={isLoading}
        error={error}
        empty={empty}
      />
    </section>
  );
}