import { motion } from 'framer-motion'
import { EXPERIENCE } from '@/data/content'
import { GlassCard, SectionHeading } from '@/components/ui/primitives'
import { fadeUp, staggerContainer } from '@/animations/variants'

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-secondary/10 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built production systems"
          description="Timeline of roles focused on APIs, messaging, and shipping dependable product backends."
        />

        <div className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent md:left-1/2 md:-translate-x-px" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-10"
          >
            {EXPERIENCE.map((job, index) => {
              const left = index % 2 === 0
              return (
                <motion.div
                  key={job.id}
                  variants={fadeUp}
                  className={`relative md:grid md:grid-cols-2 md:gap-10 ${
                    left ? '' : 'md:[&>*:first-child]:col-start-2'
                  }`}
                >
                  <span className="absolute left-4 top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_16px_rgba(6,182,212,0.9)] md:left-1/2" />
                  <GlassCard className="ml-10 md:ml-0">
                    <p className="font-mono text-xs text-accent">{job.period}</p>
                    <h3 className="mt-2 text-xl font-semibold text-text">{job.role}</h3>
                    <p className="text-sm text-secondary">{job.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {job.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-md border border-border bg-bg/40 px-2 py-1 text-xs text-text-muted"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
