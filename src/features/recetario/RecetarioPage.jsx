import RecetaBtnNuevo from '@/features/recetario/components/RecetaBtnNuevo/RecetaBtnNuevo'
import styles from './RecetarioPage.module.css'

function RecetarioPage() {
  return (
    <section className={styles.module}>
      <header className={styles.header}>
        <div>
          <h1>Recetario y Contenido</h1>
          <p>Descubre recetas oficiales, técnicas culinarias y contenido temático por ocasión.</p>
        </div>
        <RecetaBtnNuevo />
      </header>
      <article className={styles.placeholderCard}>
        Tus recetas aparecerán aquí. Crea una receta nueva para comenzar.
      </article>
    </section>
  )
}

export default RecetarioPage
