import { motion } from 'framer-motion'
import { ACHIEVEMENT_STATS } from '@/data/content'
import { SectionHeading } from '@/components/ui/primitives'
import { useInViewOnce } from '@/hooks/useInViewOnce'
import { useCountUp } from '@/hooks/useCountUp'
import { fadeUp, staggerContainer } from '@/animations/variants'

function StatCard({
  label,
  value,
  suffix,
  active,
}: {
  label: string
  value: number
  suffix: string
  active: boolean
}) {
  const count = useCountUp(value, active)

  return (
    <motion.div
      variants={fadeUp}
      className="glass relative overflow-hidden rounded-2xl p-8 text-center"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <p className="relative font-mono text-5xl font-semibold text-gradient md:text-6xl">
        {count}
        {suffix}
      </p>
      <p className="relative mt-3 text-sm text-text-muted md:text-base">{label}</p>
    </motion.div>
  )
}

export function Achievements() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.35)

  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Numbers that reflect shipped systems"
          align="center"
        />
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-3"
        >
          {ACHIEVEMENT_STATS.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              active={inView}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
