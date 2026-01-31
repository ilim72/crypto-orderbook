import { useEffect, useRef } from 'react'
import type { PriceLevel } from '../../types/orderbook'
import styles from './CanvasOverlay.module.css'

interface Props {
  levels: PriceLevel[]
  maxTotal: number
  side: 'bid' | 'ask'
}

const ROW_HEIGHT = 26
const PADDING_TOP = 0

const BID_COLOR = 'rgba(0,192,135,0.12)'
const ASK_COLOR = 'rgba(232,65,66,0.12)'

export function CanvasOverlay({ levels, maxTotal, side }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const parent = canvas.parentElement
    if (!parent) return

    const w = parent.offsetWidth
    const h = parent.offsetHeight
    const dpr = window.devicePixelRatio || 1

    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, w, h)

    if (maxTotal === 0) return

    ctx.fillStyle = side === 'bid' ? BID_COLOR : ASK_COLOR

    for (let i = 0; i < levels.length; i++) {
      const pct = levels[i]!.total / maxTotal
      const barW = w * pct
      const y = PADDING_TOP + i * ROW_HEIGHT
      if (side === 'bid') {
        ctx.fillRect(w - barW, y, barW, ROW_HEIGHT)
      } else {
        ctx.fillRect(0, y, barW, ROW_HEIGHT)
      }
    }
  }, [levels, maxTotal, side])

  return <canvas ref={canvasRef} className={styles.canvas} />
}
