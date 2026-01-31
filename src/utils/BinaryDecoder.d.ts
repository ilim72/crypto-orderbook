export class BinaryDecoder {
  constructor()
  processedCount: number
  decode(rawData: {
    u: number
    b: [string, string][]
    a: [string, string][]
  }): {
    type: string
    timestamp: number
    sequence: number
    bids: { price: number; amount: number; raw: [string, string] }[]
    asks: { price: number; amount: number; raw: [string, string] }[]
    meta: { packetId: number }
  }
}
