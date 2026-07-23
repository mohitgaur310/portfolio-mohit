import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const start = performance.now()
    const duration = 1800

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.max(0, Math.min(100, Math.round(eased * 100))))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setTimeout(onDone, 250)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative mb-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10 shadow-[0_0_50px_rgba(59,130,246,0.35)]"
      >
        <span className="font-mono text-2xl font-bold text-primary">MG</span>
      </motion.div>
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-text-muted">
        Initializing systems
      </p>
      <div className="h-1 w-56 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 font-mono text-sm text-accent">{progress}%</p>
    </motion.div>
  )
}
