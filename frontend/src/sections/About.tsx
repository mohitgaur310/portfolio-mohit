import { motion } from 'framer-motion'
import { ABOUT_STATS, PERSONAL, SKILL_PROGRESS } from '@/data/content'
import { SectionHeading, GlassCard } from '@/components/ui/primitives'
import { staggerContainer } from '@/animations/variants'
import { useInViewOnce } from '@/hooks/useInViewOnce'

const TIMELINE = [
  { year: '2022', title: 'Started Backend Journey', detail: 'Node.js APIs & MongoDB foundations' },
  { year: '2023', title: 'Production Systems', detail: 'Queues, WebSockets & cloud storage' },
  { year: '2024', title: 'Distributed Architecture', detail: 'Realtime apps & performance tuning' },
  { year: 'Now', title: 'Backend First Engineer', detail: 'Scalable APIs & system design' },
]

export function About() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.3)

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Backend-first engineer crafting reliable systems"
          description="I design and ship APIs, event-driven pipelines, and real-time experiences that stay performant under load."
        />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <GlassCard className="h-full">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10 font-mono text-xl font-bold text-primary">
                  MG
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text">{PERSONAL.name}</h3>
                  <p className="text-sm text-accent">{PERSONAL.role}</p>
                  <p className="text-xs text-text-muted">{PERSONAL.location}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-text-muted md:text-base">
                I specialize in Node.js ecosystems — REST APIs, message queues, caching layers,
                and WebSocket-powered products. My focus is clear contracts, resilient
                infrastructure, and measurable performance.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {ABOUT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border bg-bg/40 p-3"
                  >
                    <p className="text-lg font-semibold text-text md:text-xl">{stat.value}</p>
                    <p className="text-xs text-text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <div className="space-y-8">
            <div className="relative pl-6">
              <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="relative mb-6 last:mb-0"
                >
                  <span className="absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg bg-primary shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
                  <p className="font-mono text-xs text-accent">{item.year}</p>
                  <h4 className="mt-1 font-medium text-text">{item.title}</h4>
                  <p className="text-sm text-text-muted">{item.detail}</p>
                </motion.div>
              ))}
            </div>

            <div ref={ref} className="space-y-4">
              <h4 className="text-sm font-medium uppercase tracking-wider text-text-muted">
                Skills Progress
              </h4>
              {SKILL_PROGRESS.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-text">{skill.name}</span>
                    <span className="font-mono text-xs text-accent">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                      initial={{ width: 0 }}
                      animate={{ width: inView ? `${skill.level}%` : 0 }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
