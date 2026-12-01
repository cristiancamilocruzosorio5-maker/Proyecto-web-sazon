import { recetaServicio } from './recetaService'

export const recetarioService = {
  getRecetas(params = {}) {
    return recetaServicio.listar(params)
  },
}

export { recetaService, recetaServicio } from './recetaService'
