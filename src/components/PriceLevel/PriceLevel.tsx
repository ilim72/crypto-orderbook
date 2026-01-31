import type { PriceLevel as PriceLevelData } from '../../types/orderbook'
import styles from './PriceLevel.module.css'

interface Props {
  data: PriceLevelData
  maxTotal: number
  side: 'bid' | 'ask'
}

export function PriceLevel({ data, maxTotal, side }: Props) {
  const pct = maxTotal > 0 ? (data.total / maxTotal) * 100 : 0
  const color = side === 'bid' ? 'rgba(0,192,135,0.15)' : 'rgba(232,65,66,0.15)'
  const dir = side === 'bid' ? 'to left' : 'to right'
  const bg = `linear-gradient(${dir}, ${color} ${pct}%, transparent ${pct}%)`

  return (
    <div className={`${styles.row} ${styles[side]}`} style={{ background: bg }}>
      <span className={styles.price}>{data.price.toFixed(2)}</span>
      <span className={styles.amount}>{data.amount.toFixed(4)}</span>
      <span className={styles.total}>{data.total.toFixed(4)}</span>
    </div>
  )
}
