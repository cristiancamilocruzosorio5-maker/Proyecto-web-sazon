import styles from "./IngredienteChip.module.css"

function IngredienteChip({
    id,
    nombre = "",
    cantidad = "",
    isEliminado = false,
    onEliminar = () => {}
}) {
    const handleEliminarClick = () => {
        if (!isEliminado && id !== undefined && id !== null) {
            onEliminar(id)
        }
    }

    return (
        <div className={`${styles.chip} ${isEliminado ? styles.chipEliminado : ""}`} >
            <span className={styles.nombre}>{nombre}</span>

            {cantidad !== "" && cantidad !== null && cantidad !== undefined ? (
                <span className={styles.cantidad}>{cantidad}</span>
            ) : null}

            <button
                type="button"
                className={styles.botonEliminar}
                onClick={handleEliminarClick}
                disabled={isEliminado}
                aria-label={`Eliminar ${nombre || "ingrediente"} de la despensa`}
                title={`Eliminar ${nombre || "ingrediente"}`}
            >
                ×
            </button>
        </div>
    )
}
export default IngredienteChip