import styles from './RecetaTarjeta.module.css';

export default function RecetaTarjeta({ receta }) {
  const {
    titulo = 'Receta sin título',
    imagenUrl = '',
    tiempoPreparacion,
    tiempoCoccion,
    porciones,
    dificultad,
    momentoDelDia,
  } = receta;

  const altTexto = `Fotografía de ${titulo}`;

  return (
    <article className={styles['receta-tarjeta']}>
      <figure className={styles.figura}>
        {imagenUrl ? (
          <img src={imagenUrl} alt={altTexto} className={styles.imagen} loading="lazy" />
        ) : (
          <div className={styles.sinImagen} aria-label={altTexto}>
            Sin imagen
          </div>
        )}
      </figure>

      <div className={styles.contenido}>
        <h2 className={styles.titulo}>{titulo}</h2>

        <dl className={styles.metadatos}>
          {tiempoPreparacion != null && (
            <div className={styles.dato}>
              <dt>Preparación</dt>
              <dd>{tiempoPreparacion} min</dd>
            </div>
          )}
          {tiempoCoccion != null && (
            <div className={styles.dato}>
              <dt>Cocción</dt>
              <dd>{tiempoCoccion} min</dd>
            </div>
          )}
          {porciones != null && (
            <div className={styles.dato}>
              <dt>Porciones</dt>
              <dd>{porciones}</dd>
            </div>
          )}
          {dificultad && (
            <div className={styles.dato}>
              <dt>Dificultad</dt>
              <dd>{dificultad}</dd>
            </div>
          )}
          {momentoDelDia && (
            <div className={styles.dato}>
              <dt>Momento</dt>
              <dd>{momentoDelDia}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  );
}