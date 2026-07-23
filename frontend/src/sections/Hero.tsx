import { motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import {
  FaGithub,
  FaLinkedin,
  FaArrowDown,
} from 'react-icons/fa6'
import { HiArrowDownTray, HiSparkles } from 'react-icons/hi2'
import { MagneticButton } from '@/components/ui/primitives'
import { PERSONAL } from '@/data/content'
import { fadeUp, staggerContainer } from '@/animations/variants'

const HeroScene = lazy(() =>
  import('@/components/three/HeroScene').then((m) => ({ default: m.HeroScene })),
)

const TYPING_WORDS = ['Backend Engineer', 'API Architect', 'Systems Builder']

function TypingText() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = TYPING_WORDS[index]
    const speed = deleting ? 40 : 70

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        window.setTimeout(() => setDeleting(true), 1400)
        return
      }
      if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % TYPING_WORDS.length)
        return
      }
      setText(
        deleting
          ? current.slice(0, text.length - 1)
          : current.slice(0, text.length + 1),
      )
    }, speed)

    return () => clearTimeout(timer)
  }, [text, deleting, index])

  return (
    <span className="font-mono text-accent">
      {text}
      <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-accent align-middle" />
    </span>
  )
}

function DeveloperAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-10 w-full max-w-xs lg:mt-0 lg:max-w-sm"
    >
      <div className="animate-float relative">
        <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/20 blur-3xl" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-bg-card to-bg p-1 shadow-[0_0_60px_rgba(59,130,246,0.25)]">
          <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-[1.7rem] bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.25),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.2),transparent_45%)]">
            <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-mono text-4xl font-bold text-primary shadow-[0_0_40px_rgba(59,130,246,0.35)]">
              MG
            </div>
            <p className="text-sm font-medium text-text">{PERSONAL.name}</p>
            <p className="mt-1 text-xs text-text-muted">Backend · APIs · Realtime</p>
            <div className="mt-6 flex gap-2">
              {['Node', 'Redis', 'WS'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-border bg-bg/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <Suspense fallback={<div className="absolute inset-0 bg-bg" />}>
        <HeroScene />
      </Suspense>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.div
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-bg/40 px-3 py-1.5 text-xs text-text-muted backdrop-blur"
          >
            <HiSparkles className="h-3.5 w-3.5 text-accent" />
            Available for backend & systems work
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient">{PERSONAL.name}</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-5 text-xl text-text md:text-2xl">
            <TypingText />
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-text-muted md:text-lg"
          >
            {PERSONAL.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="#projects" variant="primary">
              View Projects
            </MagneticButton>
            <MagneticButton href={PERSONAL.resumeUrl} variant="secondary" download>
              <HiArrowDownTray className="h-4 w-4" />
              Download Resume
            </MagneticButton>
            <MagneticButton
              href={PERSONAL.github}
              variant="ghost"
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="GitHub"
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </MagneticButton>
            <MagneticButton
              href={PERSONAL.linkedin}
              variant="ghost"
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="LinkedIn"
            >
              <FaLinkedin className="h-4 w-4" />
              LinkedIn
            </MagneticButton>
          </motion.div>
        </motion.div>

        <DeveloperAvatar />
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-text-muted transition hover:text-accent"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5">
          <FaArrowDown className="animate-scroll-hint h-3 w-3 text-accent" />
        </span>
      </a>
    </section>
  )
}
