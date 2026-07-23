import { motion } from 'framer-motion'
import {
  HiOutlineCloud,
  HiOutlineCog6Tooth,
  HiOutlineCpuChip,
  HiOutlineQueueList,
  HiOutlineServerStack,
  HiOutlineSquare3Stack3D,
} from 'react-icons/hi2'
import { TECH_STACK } from '@/data/content'
import { GlassCard, SectionHeading, TiltCard } from '@/components/ui/primitives'
import { fadeUp, staggerContainer } from '@/animations/variants'

const ICONS = {
  server: HiOutlineServerStack,
  layout: HiOutlineSquare3Stack3D,
  database: HiOutlineCpuChip,
  queue: HiOutlineQueueList,
  cloud: HiOutlineCloud,
  tools: HiOutlineCog6Tooth,
} as const

export function TechStack() {
  return (
    <section id="tech" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I use to ship resilient backends"
          description="Grouped by layer — from Node services to queues, data stores, and delivery tooling."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TECH_STACK.map((group) => {
            const Icon = ICONS[group.icon as keyof typeof ICONS] ?? HiOutlineServerStack
            return (
              <motion.div key={group.category} variants={fadeUp}>
                <TiltCard>
                  <GlassCard className="h-full min-h-[220px]">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-semibold text-text">{group.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          data-cursor="hover"
                          className="rounded-lg border border-border bg-bg/50 px-2.5 py-1.5 text-xs text-text-muted transition hover:border-accent/40 hover:text-accent"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
