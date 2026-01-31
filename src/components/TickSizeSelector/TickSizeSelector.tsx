import type { TickSize } from '../../types/orderbook'
import styles from './TickSizeSelector.module.css'

interface Props {
  value: TickSize
  onChange: (v: TickSize) => void
}

const OPTIONS: TickSize[] = [0.01, 0.1, 1]

export function TickSizeSelector({ value, onChange }: Props) {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => onChange(Number(e.target.value) as TickSize)}
    >
      {OPTIONS.map((t) => (
        <option key={t} value={t}>{t.toFixed(2)}</option>
      ))}
    </select>
  )
}
