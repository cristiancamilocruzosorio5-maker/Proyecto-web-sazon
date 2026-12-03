import { useEffect, useState } from "react";
import { despensaService } from "@/features/despensa/services/despensaService";

export function useSugerenciasRecetas(ingredientes = []) {
    const [sugerencias, setSugerencias] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        let isActivo = true

        const sincronizarSugerencias = async () => {
            if (!Array.isArray(ingredientes) || ingredientes.length === 0) {
                setSugerencias([])
                setError(null)
                setIsLoading(false)
                return
            }

            try {
                setIsLoading(true)
                setError(null)
                const data = await despensaService.obtenerSugerenciasRecetas(ingredientes)
                if (isActivo) {
                    setSugerencias(Array.isArray(data) ? data : [])
                }
            } catch {
                if (isActivo) {
                    setError("No se pudieron recalcular las recetas sugeridas.")
                }
            } finally {
                if (isActivo) {
                    setIsLoading(false)
                }
            }
        }

        sincronizarSugerencias()

        return () => {
            isActivo = false
        }
    }, [ingredientes])

    const empty = !isLoading && !error && sugerencias.length === 0

    return {
        sugerencias,
        isLoading,
        error,
        empty
    }
}