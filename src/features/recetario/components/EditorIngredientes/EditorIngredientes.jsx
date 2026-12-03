import { useId, useState } from 'react';
import useProductos from '@/features/recetario/hooks/useProductos';
import styles from './EditorIngredientes.module.css';

const UNIDADES = [
  { valor: 'g', etiqueta: 'Gramos (g)' },
  { valor: 'und', etiqueta: 'Unidades (und)' },
  { valor: 'ml', etiqueta: 'Mililitros (ml)' },
];

const FORMULARIO_INICIAL = { productoId: '', cantidad: '', unidad: 'g' };

const EditorIngredientes = ({ ingredientes = [], setIngredientes, precarga = {} }) => {
  const idBase = useId();
  const { productos, isLoading, error, empty } = useProductos();
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [aviso, setAviso] = useState('');

  const obtenerNombre = (ingrediente) =>
    ingrediente.nombre ??
    productos.find((producto) => String(producto.id) === ingrediente.productoId)?.nombre ??
    'Producto no disponible';

  const handleChange = (evento) => {
    const { name, value } = evento.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
    setAviso('');
  };

  const handleAgregar = (evento) => {
    evento.preventDefault();

    const producto = productos.find(
      (item) => String(item.id) === formulario.productoId
    );
    if (!producto) return;

    const yaExiste = ingredientes.some(
      (item) => item.productoId === formulario.productoId
    );
    if (yaExiste) {
      setAviso('Este producto ya está en la lista de ingredientes.');
      return;
    }

    const nuevo = {
      productoId: formulario.productoId,
      nombre: producto.nombre,
      cantidad: Number(formulario.cantidad),
      unidad: formulario.unidad,
    };

    setIngredientes((prev) => [...prev, nuevo]);
    setFormulario(FORMULARIO_INICIAL);
  };

  const handleRemover = (productoId) => {
    setIngredientes((prev) =>
      prev.filter((item) => item.productoId !== productoId)
    );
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
        <form className={styles.formulario} onSubmit={handleAgregar}>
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

      {aviso && (
        <p className={styles.aviso} role="status">
          {aviso}
        </p>
      )}

      {precarga.isLoading && (
        <p className={styles.mensaje} role="status">
          Cargando ingredientes de la receta...
        </p>
      )}

      {precarga.error && (
        <p className={styles.error} role="alert">
          {precarga.error}
        </p>
      )}

      {!precarga.isLoading &&
        (ingredientes.length === 0 ? (
          <p className={styles.mensaje}>
            {precarga.empty
              ? 'Esta receta aún no tiene ingredientes.'
              : 'Aún no has agregado ingredientes.'}
          </p>
        ) : (
          <ul className={styles.lista}>
            {ingredientes.map((ingrediente) => (
              <li key={ingrediente.productoId} className={styles.item}>
                <span className={styles.itemTexto}>
                  {obtenerNombre(ingrediente)}: {ingrediente.cantidad} {ingrediente.unidad}
                </span>
                <button
                  type="button"
                  className={styles.botonRemover}
                  onClick={() => handleRemover(ingrediente.productoId)}
                  aria-label={`Remover ${obtenerNombre(ingrediente)}`}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        ))}
    </section>
  );
};

export default EditorIngredientes;
