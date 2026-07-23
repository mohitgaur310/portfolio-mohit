import { motion } from 'framer-motion'
import { TESTIMONIALS } from '@/data/content'
import { GlassCard, SectionHeading } from '@/components/ui/primitives'
import { fadeUp, staggerContainer } from '@/animations/variants'

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-40 -translate-y-1/2 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What collaborators say"
          description="Placeholder quotes — replace with real recommendations when ready."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.id} variants={fadeUp}>
              <GlassCard className="h-full">
                <p className="text-sm leading-relaxed text-text-muted">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-medium text-text">{t.name}</p>
                  <p className="text-xs text-accent">
                    {t.role} · {t.company}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
