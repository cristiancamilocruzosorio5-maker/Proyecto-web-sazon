import { useCallback, useEffect, useState } from "react";
import { despensaService } from "@/features/despensa/services/despensaService"

export function useDespensa() {
    const [ingredientes, setIngredientes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    const [eliminandoId, setEliminandoId] = useState(null)

    useEffect(() => {
        const cargarDespensa = async () => {
            try {
                setIsLoading(true)
                setError(null)
                const data = await despensaService.getDespensa()
                setIngredientes(Array.isArray(data) ? data : [])
            } catch {
                setError("No se pudieron cargar los ingredientes de tu despensa.")
            } finally {
                setIsLoading(false)
            }
        }
        cargarDespensa()
    }, [])

    const eliminarIngrediente = useCallback(async (id) => {
        try {
            setError(null)
            setEliminandoId(id)
            await despensaService.eliminarItem(id)
            setIngredientes((prev) => prev.filter((item) => item.id !== id))
        } catch {
            setError("No se pudo eliminar el ingrediente. Intenta de nuevo.")
        } finally {
            setEliminandoId(null)
        }   
    }, [])

    const empty = !isLoading && !error && ingredientes.length === 0

    return {
        ingredientes,
        isLoading,
        error,
        empty,
        eliminandoId,
        eliminarIngrediente
    }
}