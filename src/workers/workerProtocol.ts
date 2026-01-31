export interface WorkerInput {
  bids: { price: number; amount: number }[]
  asks: { price: number; amount: number }[]
  tickSize: number
}

export interface WorkerOutput {
  bids: { price: number; amount: number; total: number }[]
  asks: { price: number; amount: number; total: number }[]
  maxTotal: number
}
