import { motion } from 'framer-motion'
import { HiArrowUp } from 'react-icons/hi2'
import { PERSONAL } from '@/data/content'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border bg-bg-elevated/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row md:px-8">
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 font-mono text-sm font-bold text-accent"
          >
            MG
          </motion.span>
          <div>
            <p className="text-sm font-medium text-text">{PERSONAL.name}</p>
            <p className="text-xs text-text-muted">
              © {year} · Built with React, Three.js & Motion
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm text-text-muted transition hover:border-primary/40 hover:text-text"
          aria-label="Back to top"
        >
          Back to top
          <HiArrowUp className="h-4 w-4 transition group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  )
}
