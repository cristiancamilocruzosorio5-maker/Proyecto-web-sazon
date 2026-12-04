import styles from './RecetaBuscador.module.css';

export default function RecetaBuscador({ termino, onChangeTermino }) {
  return (
    <div className={styles.buscador}>
      <label htmlFor="buscador-recetas" className={styles.etiqueta}>
        Buscar receta por nombre o ingrediente
      </label>

      <div className={styles.campo}>
        <input
          id="buscador-recetas"
          name="buscador"
          type="search"
          className={styles.input}
          value={termino}
          placeholder="Ej. Ajiaco, ensalada, pasta..."
          autoComplete="off"
          onChange={(evento) => onChangeTermino(evento.target.value)}
        />

        {termino && (
          <button
            type="button"
            className={styles.limpiar}
            aria-label="Limpiar búsqueda"
            onClick={() => onChangeTermino('')}
          >
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}