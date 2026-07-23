import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense, useCallback, useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { ProgressBar } from '@/components/layout/ProgressBar'
import { CursorFollower } from '@/components/layout/CursorFollower'
import { Hero } from '@/sections/Hero'
import { useLenis } from '@/hooks/useLenis'
import { useGsapReveals } from '@/hooks/useGsapReveals'

const About = lazy(() =>
  import('@/sections/About').then((m) => ({ default: m.About })),
)
const TechStack = lazy(() =>
  import('@/sections/TechStack').then((m) => ({ default: m.TechStack })),
)
const Experience = lazy(() =>
  import('@/sections/Experience').then((m) => ({ default: m.Experience })),
)
const Projects = lazy(() =>
  import('@/sections/Projects').then((m) => ({ default: m.Projects })),
)
const Architecture = lazy(() =>
  import('@/sections/Architecture').then((m) => ({ default: m.Architecture })),
)
const Achievements = lazy(() =>
  import('@/sections/Achievements').then((m) => ({ default: m.Achievements })),
)
const Blogs = lazy(() =>
  import('@/sections/Blogs').then((m) => ({ default: m.Blogs })),
)
const Testimonials = lazy(() =>
  import('@/sections/Testimonials').then((m) => ({ default: m.Testimonials })),
)
const Contact = lazy(() =>
  import('@/sections/Contact').then((m) => ({ default: m.Contact })),
)

function SectionFallback() {
  return <div className="h-40 w-full animate-pulse bg-white/[0.02]" aria-hidden />
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const onDone = useCallback(() => setLoading(false), [])

  useLenis()
  useGsapReveals()

  return (
    <>
      <AnimatePresence>{loading ? <LoadingScreen onDone={onDone} /> : null}</AnimatePresence>

      {!loading ? (
        <div className="noise relative min-h-screen">
          <a
            href="#hero"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <ProgressBar />
          <CursorFollower />
          <Navbar />
          <main>
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <About />
              <TechStack />
              <Experience />
              <Projects />
              <Architecture />
              <Achievements />
              <Blogs />
              <Testimonials />
              <Contact />
            </Suspense>
          </main>
          <Footer />
        </div>
      ) : null}
    </>
  )
}
