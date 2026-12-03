export const MAESTRO_INGREDIENTES_SAZON = [
  { idIngrediente: 'ing-001', nombre: 'Pasta Espagueti Doria', categoria: 'Pastas y Granos', unidadBase: 'g' },
  { idIngrediente: 'ing-002', nombre: 'Salchichas Tradicionales Zenú', categoria: 'Carnes Frías', unidadBase: 'paq' },
  { idIngrediente: 'ing-003', nombre: 'Chocolate de Mesa Corona', categoria: 'Chocolates', unidadBase: 'g' },
  { idIngrediente: 'ing-004', nombre: 'Atún en Agua Van Camp’s', categoria: 'Conservas', unidadBase: 'lata' },
  { idIngrediente: 'ing-005', nombre: 'Galletas Saltín Noel', categoria: 'Galletas', unidadBase: 'taco' },
  { idIngrediente: 'ing-006', nombre: 'Café Molido Colcafé Clásico', categoria: 'Café', unidadBase: 'g' },
  { idIngrediente: 'ing-007', nombre: 'Aceite Vegetal Gourmet', categoria: 'Aceites', unidadBase: 'ml' },
  { idIngrediente: 'ing-008', nombre: 'Arroz Blanco Castellano', categoria: 'Pastas y Granos', unidadBase: 'kg' },
]

export const DESPENSA_REGISTROS_BASE = [
  { id: '1', idIngrediente: 'ing-001', nombreItem: 'Pasta Espagueti Doria', cantidad: '500 g' },
  { id: '2', idIngrediente: 'ing-002', nombreItem: 'Salchichas Tradicionales Zenú', cantidad: '1 paq' },
  { id: '3', idIngrediente: 'ing-003', nombreItem: 'Chocolate de Mesa Corona', cantidad: '250 g' },
  { id: '4', idIngrediente: 'ing-004', nombreItem: 'Atún en Agua Van Camp’s', cantidad: '2 latas' },
  { id: '5', idIngrediente: 'ing-005', nombreItem: 'Galletas Saltín Noel', cantidad: '2 tacos' },
]

export const DESPENSA_REGISTROS_ADICIONALES = [
  { id: '6', idIngrediente: 'ing-006', nombreItem: 'Café Molido Colcafé Clásico', cantidad: '250 g' },
  { id: '7', idIngrediente: 'ing-007', nombreItem: 'Aceite Vegetal Gourmet', cantidad: '500 ml' },
  { id: '8', idIngrediente: 'ing-008', nombreItem: 'Arroz Blanco Castellano', cantidad: '1 kg' },
]

export const DESPENSA_SEED = [
  ...DESPENSA_REGISTROS_BASE,
  ...DESPENSA_REGISTROS_ADICIONALES,
]

export const DESPENSA_ESCENARIOS = {
  vacia: [],
  parcial: DESPENSA_REGISTROS_BASE.slice(0, 3),
  completa: DESPENSA_SEED,
}

export const MOCKAPI_DESPENSA_SCHEMA = {
  recurso: '/despensa',
  campos: {
    id: 'string (consecutivo "1".."5" base + adicionales)',
    idIngrediente: 'string (FK hacia MAESTRO_INGREDIENTES_SAZON)',
    nombreItem: 'string (UTF-8, alineado con contrato HU 3.1.2/3.1.3)',
    cantidad: 'string (ej. "500 g", "1 paq")',
  },
}

export function validarIntegridadDespensaSeed(
  registros = DESPENSA_SEED,
  maestro = MAESTRO_INGREDIENTES_SAZON,
) {
  const idsMaestroValidos = new Set(maestro.map((item) => item.idIngrediente))
  const idsBaseEsperados = ['1', '2', '3', '4', '5']

  const baseConservada = idsBaseEsperados.every(
    (idEsperado, index) => registros[index]?.id === idEsperado,
  )

  const referenciasInvalidas = registros.filter(
    (item) => !idsMaestroValidos.has(item.idIngrediente),
  )

  return {
    esValido: baseConservada && referenciasInvalidas.length === 0,
    baseConservada,
    referenciasInvalidas,
  }
}