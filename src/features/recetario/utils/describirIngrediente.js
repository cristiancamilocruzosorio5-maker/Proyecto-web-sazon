export const describirIngrediente = (ingrediente, productos = []) => {
  if (typeof ingrediente === 'string') return ingrediente;

  const producto = productos.find(
    (item) => String(item.id) === String(ingrediente.productoId)
  );
  const nombre = ingrediente.nombre || producto?.nombre || 'Producto no disponible';

  return `${nombre}: ${ingrediente.cantidad} ${ingrediente.unidad}`;
};
