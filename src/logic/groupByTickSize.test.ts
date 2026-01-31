import { describe, it, expect } from 'vitest'
import { groupByTickSize } from './groupByTickSize'

describe('groupByTickSize', () => {
  it('groups prices by tick 1.0', () => {
    const levels = [
      { price: 100.12, amount: 1 },
      { price: 100.55, amount: 2 },
      { price: 101.33, amount: 3 },
    ]
    const result = groupByTickSize(levels, 1.0)
    expect(result).toEqual([
      { price: 100, amount: 3 },
      { price: 101, amount: 3 },
    ])
  })

  it('groups prices by tick 0.1', () => {
    const levels = [
      { price: 50.01, amount: 1 },
      { price: 50.05, amount: 2 },
      { price: 50.12, amount: 4 },
    ]
    const result = groupByTickSize(levels, 0.1)
    expect(result).toEqual([
      { price: 50, amount: 3 },
      { price: 50.1, amount: 4 },
    ])
  })

  it('keeps each level separate at tick 0.01', () => {
    const levels = [
      { price: 10.01, amount: 5 },
      { price: 10.02, amount: 3 },
    ]
    const result = groupByTickSize(levels, 0.01)
    expect(result).toHaveLength(2)
  })

  it('handles empty input', () => {
    expect(groupByTickSize([], 1)).toEqual([])
  })

  it('sums amounts for same bucket', () => {
    const levels = [
      { price: 99.1, amount: 1.5 },
      { price: 99.9, amount: 2.5 },
    ]
    const result = groupByTickSize(levels, 1.0)
    expect(result).toEqual([{ price: 99, amount: 4 }])
  })
})
