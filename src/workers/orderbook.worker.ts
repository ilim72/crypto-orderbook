import { groupByTickSize } from '../logic/groupByTickSize'
import type { WorkerInput, WorkerOutput } from './workerProtocol'

const VISIBLE_LEVELS = 25

self.onmessage = (e: MessageEvent<WorkerInput>) => {
  const { bids, asks, tickSize } = e.data

  const groupedBids = groupByTickSize(bids, tickSize)
  groupedBids.sort((a, b) => b.price - a.price)
  const topBids = groupedBids.slice(0, VISIBLE_LEVELS)

  const groupedAsks = groupByTickSize(asks, tickSize)
  groupedAsks.sort((a, b) => a.price - b.price)
  const topAsks = groupedAsks.slice(0, VISIBLE_LEVELS)

  let maxTotal = 0

  let cumulative = 0
  const bidsWithTotal = topBids.map((l) => {
    cumulative += l.amount
    if (cumulative > maxTotal) maxTotal = cumulative
    return { ...l, total: cumulative }
  })

  cumulative = 0
  const asksWithTotal = topAsks.map((l) => {
    cumulative += l.amount
    if (cumulative > maxTotal) maxTotal = cumulative
    return { ...l, total: cumulative }
  })

  const out: WorkerOutput = { bids: bidsWithTotal, asks: asksWithTotal, maxTotal }
  self.postMessage(out)
}
