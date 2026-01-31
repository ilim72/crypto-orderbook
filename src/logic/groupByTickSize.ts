interface RawLevel {
  price: number
  amount: number
}

interface GroupedLevel {
  price: number
  amount: number
}

function roundDown(price: number, tickSize: number): number {
  const inv = 1 / tickSize
  return Math.floor(price * inv + 1e-9) / inv
}

function roundKey(n: number, decimals: number): number {
  const f = 10 ** decimals
  return Math.round(n * f) / f
}

function decimalsOf(tick: number): number {
  const s = tick.toString()
  const dot = s.indexOf('.')
  return dot === -1 ? 0 : s.length - dot - 1
}

export function groupByTickSize(levels: RawLevel[], tickSize: number): GroupedLevel[] {
  const map = new Map<number, number>()
  const dec = decimalsOf(tickSize)

  for (let i = 0; i < levels.length; i++) {
    const l = levels[i]!
    const bucket = roundKey(roundDown(l.price, tickSize), dec)
    map.set(bucket, (map.get(bucket) ?? 0) + l.amount)
  }

  return Array.from(map, ([price, amount]) => ({ price, amount }))
}
