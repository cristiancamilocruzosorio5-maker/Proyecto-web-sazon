import { Link } from 'react-router-dom'
import styles from './RecetarioPage.module.css'

function RecetarioPage() {
  return (
    <section className={styles.module}>
      <h1>Recetario y Contenido</h1>
      <p>Descubre recetas oficiales, técnicas culinarias y contenido temático por ocasión.</p>
      <article className={styles.placeholderCard}>
        <p>Placeholder del recetario editorial (en construcción).</p>
        <Link className={styles.detailLink} to="/recetas/1">
          Ver detalle de la receta
        </Link>
      </article>
    </section>
  )
}

export default RecetarioPage
