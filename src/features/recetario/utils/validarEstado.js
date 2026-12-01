export const estadosRecetaValidos = Object.freeze(['borrador', 'publicada'])

export function validarEstado(estado) {
  return estadosRecetaValidos.includes(estado)
}
