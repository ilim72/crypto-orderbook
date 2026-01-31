import { useCallback, useEffect, useRef, useState } from 'react'
import { OrderBookEngine } from '../services/OrderBookEngine'
import { BinanceWebSocket } from '../services/BinanceWebSocket'
import type { OrderBookSnapshot, TickSize, WsStatus } from '../types/orderbook'
import type { WorkerInput, WorkerOutput } from '../workers/workerProtocol'

const FRAME_INTERVAL = 100

const EMPTY: OrderBookSnapshot = { bids: [], asks: [], maxTotal: 0 }

export function useOrderBook() {
  const [book, setBook] = useState<OrderBookSnapshot>(EMPTY)
  const [tickSize, setTickSize] = useState<TickSize>(0.1)
  const [status, setStatus] = useState<WsStatus>('disconnected')
  const [driftDetected, setDriftDetected] = useState(false)

  const engineRef = useRef<OrderBookEngine | null>(null)
  const workerRef = useRef<Worker | null>(null)
  const wsRef = useRef<BinanceWebSocket | null>(null)
  const rafRef = useRef(0)
  const lastFrameRef = useRef(0)
  const tickRef = useRef(tickSize)

  tickRef.current = tickSize

  const dismissDrift = useCallback(() => setDriftDetected(false), [])

  useEffect(() => {
    const engine = new OrderBookEngine()
    engineRef.current = engine

    const worker = new Worker(
      new URL('../workers/orderbook.worker.ts', import.meta.url),
      { type: 'module' },
    )
    workerRef.current = worker

    worker.onmessage = (e: MessageEvent<WorkerOutput>) => {
      setBook(e.data)
    }

    const ws = new BinanceWebSocket({
      onMessage: (data) => engine.ingest(data),
      onStatusChange: setStatus,
    })
    wsRef.current = ws
    ws.connect()

    const loop = (now: number) => {
      if (now - lastFrameRef.current >= FRAME_INTERVAL) {
        lastFrameRef.current = now
        const snap = engine.snapshot()

        if (snap.hasDrift) {
          setDriftDetected(true)
        }

        if (snap.bids.length === 0 && snap.asks.length === 0) {
          rafRef.current = requestAnimationFrame(loop)
          return
        }

        const msg: WorkerInput = {
          bids: snap.bids,
          asks: snap.asks,
          tickSize: tickRef.current,
        }
        worker.postMessage(msg)
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      ws.disconnect()
      worker.terminate()
    }
  }, [])

  return { book, tickSize, setTickSize, status, driftDetected, dismissDrift }
}
