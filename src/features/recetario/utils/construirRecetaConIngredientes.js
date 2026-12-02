export const construirRecetaConIngredientes = (datosReceta, ingredientes = []) => ({
  ...datosReceta,
  ingredientes: ingredientes.map(({ productoId, cantidad, unidad }) => ({
    productoId,
    cantidad,
    unidad,
  })),
});
