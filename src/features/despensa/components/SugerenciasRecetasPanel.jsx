import styles from "./SugerenciasRecetasPanel.module.css"

function SugerenciasRecetasPanel({
    sugerencias = [],
    isLoading = false,
    error = null,
    empty = false,
    despensaVacia = false
}) {
    return (
        <section className={styles.panel} aria-labelledby="titulo-sugerencias-recetas">
            <div className={styles.panelHeader}>
                <h2 id="titulo-sugerencias-recetas" className={styles.panelTitle}>
                    Recetas Sugeridas según tu Despensa
                </h2>
                <p className={styles.panelSubtitle}>
                    Se recalculan automáticamente cada vez que agregas o eliminas ingredientes.
                </p>
            </div>

            {error ? (
                <p className={styles.errorBanner} role="alert">
                    {error}
                </p>
            ) : null}

            {isLoading ? (
                <div className={styles.emptyState}>
                    Calculando coincidencias con los ingredientes de tu despensa...
                </div>
            ) : null}

            {!isLoading && !error && (despensaVacia || empty) ? (
                <div className={styles.emptyState}>
                    {despensaVacia
                        ? "Agrega ingredientes a tu despensa para descubrir recetas compatibles en tiempo real."
                        : "Aún no encontramos recetas que coincidan con tus ingredientes actuales."}
                </div>
            ) : null}

            {!isLoading && !error && sugerencias.length > 0 ? (
                <ul className={styles.grid}>
                    {sugerencias.map((receta) => {
                        const porcentaje = Math.round(
                            Number(receta.porcentajeCoincidencia ?? receta.matchPercentage ?? 0),
                        )

                        return (
                            <li key={receta.id} className={styles.card}>
                                <div className={styles.recetaInfo}>
                                    <strong className={styles.recetaTitulo}>
                                        {receta.titulo ?? receta.nombre ?? 'Receta sugerida'}
                                    </strong>
                                        {receta.tiempoPreparacion ? (
                                            <span className={styles.recetaDetalle}>
                                                Tiempo estimado: {receta.tiempoPreparacion}
                                            </span>
                                        ) : null}
                                </div>

                                <span
                                    className={styles.matchBadge}
                                    aria-label={`Coincidencia del ${porcentaje} por ciento`}
                                >
                                    {porcentaje}% match
                                </span>
                            </li>
                        )
                    })}
                </ul>
            ) : null }
        </section>
    )
}
export default SugerenciasRecetasPanel