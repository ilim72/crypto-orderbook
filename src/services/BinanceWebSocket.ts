import type { WsStatus } from '../types/orderbook'

const ENDPOINT = 'wss://stream.binance.com:9443/ws/btcusdt@depth'
const MAX_BACKOFF = 30_000

interface BinanceWsOptions {
  onMessage: (data: { u: number; b: [string, string][]; a: [string, string][] }) => void
  onStatusChange: (status: WsStatus) => void
}

export class BinanceWebSocket {
  private ws: WebSocket | null = null
  private opts: BinanceWsOptions
  private attempt = 0
  private disposed = false
  private reconnectTimer = 0

  constructor(opts: BinanceWsOptions) {
    this.opts = opts
  }

  connect() {
    this.disposed = false
    this.open()
  }

  disconnect() {
    this.disposed = true
    window.clearTimeout(this.reconnectTimer)
    this.ws?.close()
    this.ws = null
    this.opts.onStatusChange('disconnected')
  }

  private open() {
    if (this.disposed) return
    this.opts.onStatusChange('connecting')

    const ws = new WebSocket(ENDPOINT)

    ws.onopen = () => {
      this.attempt = 0
      this.opts.onStatusChange('connected')
    }

    ws.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data as string)
        this.opts.onMessage(data)
      } catch { /* malformed frame */ }
    }

    ws.onclose = () => {
      if (this.disposed) return
      this.opts.onStatusChange('disconnected')
      this.scheduleReconnect()
    }

    ws.onerror = () => {
      ws.close()
    }

    this.ws = ws
  }

  private scheduleReconnect() {
    const delay = Math.min(1000 * 2 ** this.attempt, MAX_BACKOFF)
    this.attempt++
    this.reconnectTimer = window.setTimeout(() => this.open(), delay)
  }
}
