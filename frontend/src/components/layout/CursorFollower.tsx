import { motion } from 'framer-motion'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useEffect, useState } from 'react'

export function CursorFollower() {
  const { x, y } = useMousePosition()
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches
    setVisible(isFine)
    if (!isFine) return

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      setHovering(Boolean(target.closest('a, button, [data-cursor="hover"]')))
    }

    window.addEventListener('mouseover', onOver)
    return () => window.removeEventListener('mouseover', onOver)
  }, [])

  if (!visible) return null

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[999] hidden h-3 w-3 rounded-full bg-accent mix-blend-difference md:block"
        animate={{ x: x - 6, y: y - 6, scale: hovering ? 0.5 : 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.2 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[998] hidden h-10 w-10 rounded-full border border-primary/50 md:block"
        animate={{
          x: x - 20,
          y: y - 20,
          scale: hovering ? 1.6 : 1,
          opacity: hovering ? 0.85 : 0.45,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 22, mass: 0.4 }}
      />
    </>
  )
}
