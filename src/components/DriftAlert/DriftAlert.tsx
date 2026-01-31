import { useEffect } from 'react'
import styles from './DriftAlert.module.css'

interface Props {
  visible: boolean
  onDismiss: () => void
}

export function DriftAlert({ visible, onDismiss }: Props) {
  useEffect(() => {
    if (!visible) return
    const id = setTimeout(onDismiss, 5000)
    return () => clearTimeout(id)
  }, [visible, onDismiss])

  if (!visible) return null

  return (
    <div className={styles.banner}>
      Sequence gap detected — data may be incomplete
    </div>
  )
}
