import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { PROJECTS } from '@/data/content'
import type { Project } from '@/types'
import { GlassCard, SectionHeading, TiltCard } from '@/components/ui/primitives'
import { Modal } from '@/components/ui/Modal'
import { fadeUp, staggerContainer } from '@/animations/variants'

function ProjectModal({
  project,
  open,
  onClose,
}: {
  project: Project | null
  open: boolean
  onClose: () => void
}) {
  if (!project) return null

  return (
    <Modal open={open} onClose={onClose}>
      <div
        className="mb-6 h-1.5 w-24 rounded-full"
        style={{ background: project.accent }}
      />
      <h3 className="pr-10 text-2xl font-semibold text-text md:text-3xl">
        {project.title}
      </h3>
      <p className="mt-2 text-accent">{project.tagline}</p>

      <div className="mt-8 space-y-6">
        <section>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
            Overview
          </h4>
          <p className="text-sm leading-relaxed text-text-muted md:text-base">
            {project.overview}
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
            Architecture
          </h4>
          <p className="rounded-xl border border-border bg-bg/50 p-4 font-mono text-xs leading-relaxed text-accent md:text-sm">
            {project.architecture}
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs text-primary"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
            Features
          </h4>
          <ul className="grid gap-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li
                key={f}
                className="rounded-lg border border-border bg-bg/40 px-3 py-2 text-sm text-text"
              >
                {f}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
            Challenges
          </h4>
          <ul className="space-y-2">
            {project.challenges.map((c) => (
              <li key={c} className="flex gap-2 text-sm text-text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm text-text transition hover:border-primary/40"
            >
              <FaGithub /> GitHub
            </a>
          ) : null}
          {project.liveDemo ? (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm text-white"
            >
              <FaExternalLinkAlt /> Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center rounded-xl border border-border px-4 py-2 text-sm text-text-muted">
              Live demo — coming soon
            </span>
          )}
        </div>
      </div>
    </Modal>
  )
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work that ships under load"
          description="Each project opens into a deep dive — architecture, challenges, and the stack behind it."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 md:grid-cols-2"
        >
          {PROJECTS.map((project) => (
            <motion.div key={project.id} variants={fadeUp}>
              <TiltCard>
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="h-full w-full text-left"
                  data-cursor="hover"
                >
                  <GlassCard className="h-full">
                    <div
                      className="mb-5 h-32 rounded-xl border border-white/5"
                      style={{
                        background: `linear-gradient(135deg, ${project.accent}33, transparent 60%), radial-gradient(circle at 80% 20%, ${project.accent}44, transparent 40%)`,
                      }}
                    />
                    <h3 className="text-xl font-semibold text-text">{project.title}</h3>
                    <p className="mt-2 text-sm text-text-muted">{project.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-border px-2 py-1 text-[11px] text-text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="mt-5 text-xs font-medium text-accent">
                      View case study →
                    </p>
                  </GlassCard>
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ProjectModal
        project={active}
        open={Boolean(active)}
        onClose={() => setActive(null)}
      />
    </section>
  )
}
