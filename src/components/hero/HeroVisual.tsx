import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * Decorative "inference console": a small network graph with flowing edges and
 * a log of a retrieval-augmented pipeline. Illustrative only, no real metrics.
 */

const layers = [
  [30, 70, 110],
  [20, 55, 90, 125],
  [40, 75, 110],
  [75],
]
const xs = [40, 130, 220, 300]

const logLines = [
  { k: 'query', v: '"How does the cache decide on a hit?"' },
  { k: 'embed', v: 'sentence-transformers → 384-d vector' },
  { k: 'cache', v: 'semantic lookup · scoped to tenant' },
  { k: 'retrieve', v: 'dense + BM25 → reciprocal rank fusion' },
  { k: 'route', v: 'policy → model tier selected' },
  { k: 'answer', v: 'grounded response with citations' },
]

export function HeroVisual() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? logLines.length : 0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setStep((s) => (s >= logLines.length + 3 ? 0 : s + 1)), 750)
    return () => clearInterval(id)
  }, [reduce])

  const edges: { x1: number; y1: number; x2: number; y2: number; i: number }[] = []
  layers.slice(0, -1).forEach((layer, li) =>
    layer.forEach((y1, a) =>
      layers[li + 1].forEach((y2, b) => edges.push({ x1: xs[li], y1, x2: xs[li + 1], y2, i: li * 10 + a + b })),
    ),
  )

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-md [perspective:1200px]"
      aria-hidden="true"
    >
      {/* soft glow */}
      <div className="absolute -inset-8 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl" />

      <div className="glass overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)]">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <span className="font-mono text-[11px] text-subtle">rag_pipeline.py</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-subtle">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-green-500" /> live
          </span>
        </div>

        {/* network */}
        <div className="relative border-b border-line px-4 py-5">
          <svg viewBox="0 0 340 150" className="h-auto w-full">
            <defs>
              <linearGradient id="edge" x1="0" x2="1">
                <stop offset="0" stopColor="var(--violet)" />
                <stop offset="1" stopColor="var(--blue)" />
              </linearGradient>
            </defs>
            {edges.map((e) => (
              <g key={`${e.x1}-${e.y1}-${e.x2}-${e.y2}`}>
                <line {...e} stroke="var(--line-strong)" strokeWidth="1" />
                <line
                  {...e}
                  stroke="url(#edge)"
                  strokeWidth="1.2"
                  className="edge-flow"
                  style={{ animationDelay: `${(e.i % 7) * -0.35}s`, opacity: 0.55 }}
                />
              </g>
            ))}
            {layers.map((layer, li) =>
              layer.map((y, ni) => (
                <motion.circle
                  key={`${li}-${ni}`}
                  cx={xs[li]}
                  cy={y}
                  r={li === layers.length - 1 ? 7 : 5}
                  fill="var(--bg-elev)"
                  stroke="url(#edge)"
                  strokeWidth="1.5"
                  animate={reduce ? undefined : { scale: [1, 1.18, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: li * 0.3 + ni * 0.15 }}
                  style={{ transformOrigin: `${xs[li]}px ${y}px` }}
                />
              )),
            )}
          </svg>
        </div>

        {/* log */}
        <div className="min-h-[214px] space-y-2 px-4 py-4 font-mono text-[11.5px] leading-relaxed sm:text-xs">
          {logLines.map((line, i) => (
            <motion.div
              key={line.k}
              initial={false}
              animate={{ opacity: i < step ? 1 : 0, x: i < step ? 0 : -6 }}
              transition={{ duration: 0.3 }}
              className="flex gap-3"
            >
              <span className="w-16 shrink-0 text-violet">{line.k}</span>
              <span className={`text-muted ${i === step - 1 && step <= logLines.length ? 'caret' : ''}`}>{line.v}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* floating chips */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="glass absolute -top-4 -right-3 rounded-xl px-3 py-2 font-mono text-[11px] text-muted shadow-lg sm:-right-8"
      >
        <span className="text-fg">LLM</span> · RAG · Agents
      </motion.div>
      <motion.div
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="glass absolute -bottom-4 -left-3 rounded-xl px-3 py-2 font-mono text-[11px] text-muted shadow-lg sm:-left-8"
      >
        <span className="text-gradient font-medium">FastAPI</span> + React
      </motion.div>
    </motion.div>
  )
}
