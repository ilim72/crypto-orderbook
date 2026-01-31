import { BinaryDecoder } from '../utils/BinaryDecoder'

export interface EngineSnapshot {
  bids: { price: number; amount: number }[]
  asks: { price: number; amount: number }[]
  hasDrift: boolean
}

export class OrderBookEngine {
  private bids = new Map<number, number>()
  private asks = new Map<number, number>()
  private lastSequence = -1
  private drift = false
  private decoder = new BinaryDecoder()

  ingest(raw: { u: number; b: [string, string][]; a: [string, string][] }) {
    const decoded = this.decoder.decode(raw)

    if (this.lastSequence !== -1 && decoded.sequence > this.lastSequence + 1) {
      this.drift = true
    }
    this.lastSequence = decoded.sequence

    this.mergeList(this.bids, decoded.bids)
    this.mergeList(this.asks, decoded.asks)
  }

  snapshot(): EngineSnapshot {
    const bids = Array.from(this.bids, ([price, amount]) => ({ price, amount }))
    const asks = Array.from(this.asks, ([price, amount]) => ({ price, amount }))
    const hasDrift = this.drift
    this.drift = false
    return { bids, asks, hasDrift }
  }

  private mergeList(
    map: Map<number, number>,
    updates: { price: number; amount: number }[],
  ) {
    for (let i = 0; i < updates.length; i++) {
      const { price, amount } = updates[i]!
      if (amount === 0) {
        map.delete(price)
      } else {
        map.set(price, amount)
      }
    }
  }
}
