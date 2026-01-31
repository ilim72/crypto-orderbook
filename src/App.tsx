import { useOrderBook } from './hooks/useOrderBook'
import { OrderBook } from './components/OrderBook/OrderBook'
import { TickSizeSelector } from './components/TickSizeSelector/TickSizeSelector'
import { ConnectionStatus } from './components/ConnectionStatus/ConnectionStatus'
import { DriftAlert } from './components/DriftAlert/DriftAlert'
import styles from './App.module.css'

export function App() {
  const { book, tickSize, setTickSize, status, driftDetected, dismissDrift } =
    useOrderBook()

  return (
    <div className={styles.root}>
      <DriftAlert visible={driftDetected} onDismiss={dismissDrift} />

      <header className={styles.header}>
        <h1 className={styles.title}>BTC/USDT Order Book</h1>
        <div className={styles.controls}>
          <TickSizeSelector value={tickSize} onChange={setTickSize} />
          <ConnectionStatus status={status} />
        </div>
      </header>

      <OrderBook data={book} />
    </div>
  )
}
