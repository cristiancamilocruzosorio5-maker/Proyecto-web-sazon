export function agregarPaso(pasos) {
  return [...pasos, '']
}

export function actualizarPaso(pasos, indice, descripcion) {
  return pasos.map((paso, index) => (index === indice ? descripcion : paso))
}

function moverPaso(pasos, indice, desplazamiento) {
  const destino = indice + desplazamiento
  if (indice < 0 || indice >= pasos.length || destino < 0 || destino >= pasos.length) {
    return pasos
  }

  const siguientesPasos = [...pasos]
  const pasoActual = siguientesPasos[indice]
  siguientesPasos[indice] = siguientesPasos[destino]
  siguientesPasos[destino] = pasoActual
  return siguientesPasos
}

export function subirPaso(pasos, indice) {
  return moverPaso(pasos, indice, -1)
}

export function bajarPaso(pasos, indice) {
  return moverPaso(pasos, indice, 1)
}

export function eliminarPaso(pasos, indice) {
  if (indice < 0 || indice >= pasos.length) {
    return pasos
  }

  return pasos.filter((_, index) => index !== indice)
}

export function construirPasosNumerados(pasos) {
  return pasos.map((descripcion, indice) => ({
    numero: indice + 1,
    descripcion: descripcion.trim(),
  }))
}