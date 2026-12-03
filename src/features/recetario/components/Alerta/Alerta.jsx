import styles from './Alerta.module.css'

function Alerta({ tipo, children }) {
  const alertClass = tipo === 'success' ? styles.success : styles.error

  return (
    <p className={`${styles.alerta} ${alertClass}`} role="alert">
      {children}
    </p>
  )
}

export default Alerta
