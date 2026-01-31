import type { OrderBookSnapshot } from '../../types/orderbook'
import { PriceLevel } from '../PriceLevel/PriceLevel'
import { CanvasOverlay } from '../CanvasOverlay/CanvasOverlay'
import styles from './OrderBook.module.css'

interface Props {
  data: OrderBookSnapshot
}

export function OrderBook({ data }: Props) {
  return (
    <div className={styles.grid}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span>Price (USDT)</span>
          <span>Amount (BTC)</span>
          <span>Total</span>
        </div>
        <div className={styles.body}>
          <CanvasOverlay levels={data.bids} maxTotal={data.maxTotal} side="bid" />
          {data.bids.map((l) => (
            <PriceLevel key={l.price} data={l} maxTotal={data.maxTotal} side="bid" />
          ))}
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.header}>
          <span>Price (USDT)</span>
          <span>Amount (BTC)</span>
          <span>Total</span>
        </div>
        <div className={styles.body}>
          <CanvasOverlay levels={data.asks} maxTotal={data.maxTotal} side="ask" />
          {data.asks.map((l) => (
            <PriceLevel key={l.price} data={l} maxTotal={data.maxTotal} side="ask" />
          ))}
        </div>
      </div>
    </div>
  )
}
