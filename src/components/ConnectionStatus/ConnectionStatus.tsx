import type { WsStatus } from '../../types/orderbook'
import styles from './ConnectionStatus.module.css'

const LABELS: Record<WsStatus, string> = {
  connected: 'Connected',
  connecting: 'Connecting…',
  disconnected: 'Disconnected',
}

const COLORS: Record<WsStatus, string> = {
  connected: '#00c087',
  connecting: '#f0b90b',
  disconnected: '#e84142',
}

export function ConnectionStatus({ status }: { status: WsStatus }) {
  return (
    <span className={styles.indicator}>
      <span className={styles.dot} style={{ background: COLORS[status] }} />
      {LABELS[status]}
    </span>
  )
}
