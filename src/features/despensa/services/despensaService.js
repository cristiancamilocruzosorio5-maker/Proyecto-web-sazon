import axiosClient from '@/core/api/axiosClient'
import {
  DESPENSA_ESCENARIOS,
  validarIntegridadDespensaSeed
} from "@/features/despensa/services/despensaSeed"

export const despensaService = {
  async getDespensa() {
    try {
      const response = await axiosClient.get('/despensa')
      return response.data
    } catch (error) {
      console.error('Error consultando despensa', error)
      throw error
    }
  },

  async eliminarItem(id) {
    if (id === undefined || id === null || id === "") {
      throw new Error('El ID del ingrediente es obligatorio para eliminarlo')
    }

    try {
      const response = await axiosClient.delete(`/despensa/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error eliminado el ingrediente con id ${id}`, error)
      throw error
    }
  },  

  async obtenerSugerenciasRecetas(ingredientes = []) {
    try {
      const ids = ingredientes
        .map((item) => item.idIngrediente ?? item.id)
        .filter(Boolean)
  
      const response = await axiosClient.get("/despensa/sugerencias", {
        params: {
          ingredientes: ids.join(","),
        },
      })
      return response.data
    } catch (error) {
      console.error("Error consultando sugerencias de recetas", error)
      throw error
    }
  },

async sembrarDespensa(escenario = 'completa') {
    const registros = DESPENSA_ESCENARIOS[escenario] ?? DESPENSA_ESCENARIOS.completa

    if (registros.length > 0) {
      const { referenciasInvalidas } = validarIntegridadDespensaSeed(registros)
      if (referenciasInvalidas.length > 0) {
        throw new Error(
          `Semilla inválida: referencias no encontradas (${referenciasInvalidas.length})`,
        )
      }
    }

    try {
      const creados = []
      for (const item of registros) {
        const response = await axiosClient.post('/despensa', item)
        creados.push(response.data)
      }
      return creados
    } catch (error) {
      console.error('Error sembrando datos iniciales en despensa', error)
      throw error
    }
  },
  
}
