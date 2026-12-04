export function formatoCantidad(cantidad, unidad) {
  const cantidadNormalizada =
    cantidad == null || String(cantidad).trim() === ''
      ? ''
      : typeof cantidad === 'number'
        ? Number.isFinite(cantidad)
          ? String(cantidad)
          : ''
        : String(cantidad).trim()

  const unidadNormalizada =
    unidad == null || String(unidad).trim() === '' ? '' : String(unidad).trim()

  if (!cantidadNormalizada) return unidadNormalizada

  const valorNumerico = Number(cantidadNormalizada)
  const cantidadLimpia =
    cantidadNormalizada !== '' && Number.isFinite(valorNumerico)
      ? String(valorNumerico)
      : cantidadNormalizada

  return unidadNormalizada ? `${cantidadLimpia} ${unidadNormalizada}` : cantidadLimpia
}

export default formatoCantidad
