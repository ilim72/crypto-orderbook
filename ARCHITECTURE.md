# Architecture

## Data Flow

```
Binance WebSocket (100+ msg/sec)
        │
        ▼
  BinaryDecoder.decode()
        │
        ▼
  OrderBookEngine (Map<price, amount> buffer)
        │  snapshot() @ 10fps via rAF
        ▼
  Web Worker (groupByTickSize → sort → cumulative totals)
        │  postMessage
        ▼
  React setState → render
```

## Throttling: requestAnimationFrame + Time Gate

Incoming WebSocket messages mutate the `OrderBookEngine` buffer synchronously on the main thread — this is an O(1) `Map.set` per price level, so it adds no measurable overhead.

A `requestAnimationFrame` loop runs continuously. On each frame it checks whether 100ms have elapsed since the last snapshot. If yes, it calls `engine.snapshot()` and sends the data to the Web Worker for processing. This produces a stable 10fps update cadence.

Why rAF over setInterval:
- rAF is synchronized with the browser paint cycle, avoiding layout thrashing or redundant work between paints.
- The browser automatically pauses rAF when the tab is hidden, saving CPU.
- setInterval can drift and fire even when the tab is inactive.

## Web Worker

Grouping by tick size and sorting 1000+ price levels is offloaded to a dedicated worker thread. The worker receives raw bid/ask arrays, groups them, sorts, computes cumulative totals, slices the top 25 levels, and posts the result back. This keeps the main thread free for rendering.

## Canvas Overlay

Depth visualization is rendered on a `<canvas>` element positioned absolutely over the HTML price list. Each frame draws horizontal bars proportional to cumulative total / maxTotal. This avoids creating/updating individual DOM elements for the gradient bars, though CSS gradient fallbacks are also present on each row for browsers where canvas is slow.

## Drift Detection

`OrderBookEngine` tracks the last sequence number. If a gap is detected (`sequence > lastSequence + 1`), a drift flag is raised and surfaced to the UI as a dismissable banner.
