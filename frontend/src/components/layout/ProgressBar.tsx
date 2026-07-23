import { motion } from 'framer-motion'
import { useScrollProgress } from '@/hooks/useScrollProgress'

export function ProgressBar() {
  const progress = useScrollProgress()

  return (
    <div className="fixed left-0 right-0 top-0 z-[90] h-[2px] bg-transparent">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-primary via-secondary to-accent"
        style={{ scaleX: progress }}
      />
    </div>
  )
}
