import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'
import { PERSONAL } from '@/data/content'
import { GlassCard, MagneticButton, SectionHeading } from '@/components/ui/primitives'
import { fadeUp } from '@/animations/variants'
import { cn } from '@/utils/cn'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    setError('')

    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
    }

    try {
      const res = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null
        throw new Error(body?.error ?? 'Failed to send message')
      }

      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-muted/60 focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something that scales"
          description="Have a backend challenge, API redesign, or realtime product idea? Reach out."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold text-text">Connect</h3>
              <div className="mt-5 space-y-3">
                <a
                  href={`mailto:${PERSONAL.email}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-bg/40 px-4 py-3 text-sm text-text-muted transition hover:border-accent/40 hover:text-text"
                >
                  <FaEnvelope className="text-accent" />
                  {PERSONAL.email}
                </a>
                <a
                  href={PERSONAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border bg-bg/40 px-4 py-3 text-sm text-text-muted transition hover:border-primary/40 hover:text-text"
                >
                  <FaLinkedin className="text-primary" />
                  LinkedIn
                </a>
                <a
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border bg-bg/40 px-4 py-3 text-sm text-text-muted transition hover:border-secondary/40 hover:text-text"
                >
                  <FaGithub className="text-secondary" />
                  GitHub
                </a>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <GlassCard hover={false}>
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs text-text-muted">
                    Name
                    <input
                      name="name"
                      required
                      className={cn(inputClass, 'mt-1.5')}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </label>
                  <label className="block text-xs text-text-muted">
                    Email
                    <input
                      name="email"
                      type="email"
                      required
                      className={cn(inputClass, 'mt-1.5')}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </label>
                </div>
                <label className="block text-xs text-text-muted">
                  Subject
                  <input
                    name="subject"
                    required
                    className={cn(inputClass, 'mt-1.5')}
                    placeholder="Project inquiry"
                  />
                </label>
                <label className="block text-xs text-text-muted">
                  Message
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className={cn(inputClass, 'mt-1.5 resize-y')}
                    placeholder="Tell me about the system you want to build..."
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton type="submit" variant="primary">
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </MagneticButton>
                  {status === 'success' ? (
                    <p className="text-sm text-accent">Message sent successfully.</p>
                  ) : null}
                  {status === 'error' ? (
                    <p className="text-sm text-red-400">{error}</p>
                  ) : null}
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
