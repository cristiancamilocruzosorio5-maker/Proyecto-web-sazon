import styles from './RecetaFiltros.module.css';

export default function RecetaFiltros({ filtros, onChangeFiltro, onLimpiar }) {
  return (
    <form
      className={styles.filtros}
      aria-label="Filtros de recetas"
      onSubmit={(evento) => evento.preventDefault()}
    >
      <div className={styles.campo}>
        <label htmlFor="filtro-tiempo" className={styles.etiqueta}>
          Tiempo máximo
        </label>
        <select
          id="filtro-tiempo"
          name="tiempo"
          className={styles.select}
          value={filtros.tiempo}
          onChange={(evento) => onChangeFiltro('tiempo', evento.target.value)}
        >
          <option value="">Todos los tiempos</option>
          <option value="15">Hasta 15 min</option>
          <option value="30">Hasta 30 min</option>
          <option value="45">Hasta 45 min</option>
          <option value="60">Hasta 60 min</option>
        </select>
      </div>

      <div className={styles.campo}>
        <label htmlFor="filtro-dificultad" className={styles.etiqueta}>
          Dificultad
        </label>
        <select
          id="filtro-dificultad"
          name="dificultad"
          className={styles.select}
          value={filtros.dificultad}
          onChange={(evento) => onChangeFiltro('dificultad', evento.target.value)}
        >
          <option value="">Todas las dificultades</option>
          <option value="facil">Fácil</option>
          <option value="media">Media</option>
          <option value="dificil">Difícil</option>
        </select>
      </div>

      <div className={styles.campo}>
        <label htmlFor="filtro-momento-dia" className={styles.etiqueta}>
          Momento del día
        </label>
        <select
          id="filtro-momento-dia"
          name="momentoDia"
          className={styles.select}
          value={filtros.momentoDia}
          onChange={(evento) => onChangeFiltro('momentoDia', evento.target.value)}
        >
          <option value="">Todos los momentos</option>
          <option value="desayuno">Desayuno</option>
          <option value="almuerzo">Almuerzo</option>
          <option value="cena">Cena</option>
          <option value="snack">Snack</option>
        </select>
      </div>

      <button
        type="button"
        className={styles.botonLimpiar}
        onClick={onLimpiar}
      >
        Limpiar filtros
      </button>
    </form>
  );
}