import useIngredientesReceta from '@/features/recetario/hooks/useIngredientesReceta'
import { formatoCantidad } from '@/features/recetario/utils/formatoCantidad'
import styles from '@/features/recetario/components/RecetaIngredientes/RecetaIngredientes.module.css'

function obtenerNombreIngrediente(ingrediente) {
  const nombre =
    ingrediente?.nombreIngrediente ??
    ingrediente?.nombre ??
    ingrediente?.ingrediente ??
    ingrediente?.name

  if (nombre && typeof nombre === 'object') {
    return nombre.nombre ?? nombre.titulo ?? nombre.name ?? 'Ingrediente'
  }

  return nombre ?? 'Ingrediente'
}

function obtenerNombreProducto(producto) {
  if (!producto || typeof producto !== 'object') return 'No asociado'

  const nombre = producto.nombre ?? producto.nombreProducto ?? producto.name
  const marca = producto.marca ?? producto.brand

  if (nombre && marca && String(nombre) !== String(marca)) {
    return `${nombre} · ${marca}`
  }

  return nombre ?? marca ?? 'No asociado'
}

function RecetaIngredientes({ recetaId }) {
  const { ingredientes, isLoading, error, empty } = useIngredientesReceta(recetaId)

  return (
    <section
      className={styles['receta-ingredientes-lista']}
      aria-labelledby="receta-ingredientes-titulo"
    >
      <h2 id="receta-ingredientes-titulo">Ingredientes</h2>

      {isLoading && (
        <p className={styles.estado} role="status">
          Cargando ingredientes...
        </p>
      )}

      {!isLoading && error && (
        <p className={`${styles.estado} ${styles.estadoError}`} role="alert">
          No fue posible cargar los ingredientes de esta receta.
        </p>
      )}

      {!isLoading && !error && empty && (
        <p className={styles.estado} role="status">
          Esta receta aún no tiene ingredientes asociados.
        </p>
      )}

      {!isLoading && !error && !empty && (
        <div className={styles.contenedorTabla}>
          <table className={styles.tabla}>
            <caption>Ingredientes, cantidades y productos Nutresa asociados</caption>
            <thead>
              <tr>
                <th scope="col">Ingrediente</th>
                <th scope="col">Cantidad</th>
                <th scope="col">Producto Nutresa asociado</th>
              </tr>
            </thead>
            <tbody>
              {ingredientes.map((ingrediente, indice) => (
                <tr key={ingrediente.id ?? `${obtenerNombreIngrediente(ingrediente)}-${indice}`}>
                  <td>{obtenerNombreIngrediente(ingrediente)}</td>
                  <td>
                    {formatoCantidad(
                      ingrediente.cantidad ?? ingrediente.quantity,
                      ingrediente.unidad ?? ingrediente.unidadMedida ?? ingrediente.unit,
                    ) || 'No especificada'}
                  </td>
                  <td>{obtenerNombreProducto(ingrediente.productoNutresa)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default RecetaIngredientes
