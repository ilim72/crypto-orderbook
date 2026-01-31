export interface PriceLevel {
  price: number
  amount: number
  total: number
}

export interface OrderBookSnapshot {
  bids: PriceLevel[]
  asks: PriceLevel[]
  maxTotal: number
}

export interface DecodedUpdate {
  type: string
  timestamp: number
  sequence: number
  bids: { price: number; amount: number; raw: [string, string] }[]
  asks: { price: number; amount: number; raw: [string, string] }[]
  meta: { packetId: number }
}

export type TickSize = 0.01 | 0.1 | 1

export type WsStatus = 'connecting' | 'connected' | 'disconnected'
