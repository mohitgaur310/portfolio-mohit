import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { fadeUp } from '@/animations/variants'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  className?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center mx-auto max-w-2xl',
        className,
      )}
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-text md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base text-text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  target?: string
  rel?: string
  download?: boolean
  type?: 'button' | 'submit'
  ariaLabel?: string
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  variant = 'primary',
  target,
  rel,
  download,
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300 will-change-transform'

  const variants = {
    primary:
      'bg-primary text-white shadow-[0_0_30px_rgba(59,130,246,0.35)] hover:shadow-[0_0_45px_rgba(59,130,246,0.55)] hover:-translate-y-0.5',
    secondary:
      'glass text-text hover:border-primary/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] hover:-translate-y-0.5',
    ghost:
      'border border-border bg-transparent text-text-muted hover:text-text hover:border-accent/50',
  }

  const classes = cn(base, variants[variant], className)

  const inner = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={target}
        rel={rel}
        download={download}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {inner}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  )
}

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass relative overflow-hidden rounded-2xl p-6',
        hover &&
          'transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

interface TiltCardProps {
  children: ReactNode
  className?: string
}

export function TiltCard({ children, className }: TiltCardProps) {
  return (
    <motion.div
      className={cn('relative h-full', className)}
      whileHover={{ rotateX: 2, rotateY: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
    >
      {children}
    </motion.div>
  )
}
