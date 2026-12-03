import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import styles from './RecetaBtnNuevo.module.css'

function RecetaBtnNuevo() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  function handleClick() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } })
      return
    }

    navigate('/recetas/nueva')
  }

  return (
    <button className={styles['receta-btn-nuevo']} onClick={handleClick} type="button">
      <span aria-hidden="true">+</span>
      Nueva receta
    </button>
  )
}

export default RecetaBtnNuevo
