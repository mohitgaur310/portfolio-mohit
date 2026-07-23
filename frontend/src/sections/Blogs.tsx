import { motion } from 'framer-motion'
import { BLOGS } from '@/data/content'
import { GlassCard, SectionHeading, TiltCard } from '@/components/ui/primitives'
import { fadeUp, staggerContainer } from '@/animations/variants'

export function Blogs() {
  return (
    <section id="blogs" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Blogs"
          title="Technical writing on systems & backends"
          description="Notes on Node.js, Redis, RabbitMQ, and architecture decisions from production work."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 md:grid-cols-2"
        >
          {BLOGS.map((post) => (
            <motion.article key={post.id} variants={fadeUp}>
              <TiltCard>
                <GlassCard className="h-full">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-secondary/30 bg-secondary/10 px-2 py-0.5 text-[11px] text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-text md:text-xl">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs text-text-muted">
                    <span>{post.date}</span>
                    <span className="font-mono text-accent">{post.readTime}</span>
                  </div>
                </GlassCard>
              </TiltCard>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
