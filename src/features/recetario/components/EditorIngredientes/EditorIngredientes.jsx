import { useId, useState } from 'react';
import useProductos from '@/features/recetario/hooks/useProductos';
import styles from './EditorIngredientes.module.css';

const UNIDADES = [
  { valor: 'g', etiqueta: 'Gramos (g)' },
  { valor: 'und', etiqueta: 'Unidades (und)' },
  { valor: 'ml', etiqueta: 'Mililitros (ml)' },
];

const FORMULARIO_INICIAL = { productoId: '', cantidad: '', unidad: 'g' };

const EditorIngredientes = () => {
  const idBase = useId();
  const { productos, isLoading, error, empty } = useProductos();
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);

  const handleChange = (evento) => {
    const { name, value } = evento.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (evento) => {
    evento.preventDefault();
  };

  return (
    <section
      className={styles['receta-editor-ingredientes']}
      aria-labelledby={`${idBase}-titulo`}
    >
      <h2 id={`${idBase}-titulo`} className={styles.titulo}>
        Ingredientes
      </h2>

      {isLoading && <p className={styles.mensaje}>Cargando productos...</p>}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {empty && (
        <p className={styles.mensaje}>No hay productos disponibles en el catálogo.</p>
      )}

      {!isLoading && !error && !empty && (
        <form className={styles.formulario} onSubmit={handleSubmit}>
          <div className={styles.campo}>
            <label htmlFor={`${idBase}-producto`} className={styles.etiqueta}>
              Producto
            </label>
            <select
              id={`${idBase}-producto`}
              name="productoId"
              value={formulario.productoId}
              onChange={handleChange}
              className={styles.control}
              required
            >
              <option value="">Selecciona un producto</option>
              {productos.map((producto) => (
                <option key={producto.id} value={producto.id}>
                  {producto.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.fila}>
            <div className={styles.campo}>
              <label htmlFor={`${idBase}-cantidad`} className={styles.etiqueta}>
                Cantidad
              </label>
              <input
                id={`${idBase}-cantidad`}
                type="number"
                name="cantidad"
                value={formulario.cantidad}
                onChange={handleChange}
                min="0.1"
                step="0.1"
                className={styles.control}
                required
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor={`${idBase}-unidad`} className={styles.etiqueta}>
                Unidad
              </label>
              <select
                id={`${idBase}-unidad`}
                name="unidad"
                value={formulario.unidad}
                onChange={handleChange}
                className={styles.control}
                required
              >
                {UNIDADES.map((unidad) => (
                  <option key={unidad.valor} value={unidad.valor}>
                    {unidad.etiqueta}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className={styles.botonAgregar}>
            Agregar ingrediente
          </button>
        </form>
      )}
    </section>
  );
};

export default EditorIngredientes;
