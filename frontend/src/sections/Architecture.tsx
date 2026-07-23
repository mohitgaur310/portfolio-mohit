import { motion } from 'framer-motion'
import { useState } from 'react'
import { SectionHeading, GlassCard } from '@/components/ui/primitives'
import { NetworkPulse } from '@/components/ui/NetworkPulse'
import { cn } from '@/utils/cn'

const FLOWS = [
  {
    id: 'api',
    label: 'API Flow',
    nodes: ['Client', 'API Gateway', 'Service', 'Database'],
    description: 'Request lifecycle through gateway, service layer, and persistence.',
  },
  {
    id: 'redis',
    label: 'Redis Cache',
    nodes: ['Request', 'Cache Hit?', 'Redis', 'Origin DB'],
    description: 'Hot-path reads with cache-aside and TTL invalidation.',
  },
  {
    id: 'rabbit',
    label: 'RabbitMQ',
    nodes: ['Producer', 'Exchange', 'Queue', 'Consumer'],
    description: 'Async fan-out for notifications and inventory events.',
  },
  {
    id: 'ws',
    label: 'WebSocket',
    nodes: ['Client', 'WS Gateway', 'Pub/Sub', 'Clients'],
    description: 'Realtime presence and ride tracking broadcast paths.',
  },
  {
    id: 'db',
    label: 'Database',
    nodes: ['Write', 'Primary', 'Replica', 'Read'],
    description: 'Primary writes with replica reads for scale.',
  },
] as const

function FlowDiagram({ nodes, active }: { nodes: readonly string[]; active: boolean }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:gap-3">
      {nodes.map((node, i) => (
        <div key={node} className="flex items-center gap-2 md:gap-3">
          <motion.div
            animate={
              active
                ? {
                    boxShadow: [
                      '0 0 0 rgba(59,130,246,0)',
                      '0 0 24px rgba(59,130,246,0.55)',
                      '0 0 0 rgba(59,130,246,0)',
                    ],
                  }
                : {}
            }
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25 }}
            className="rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 font-mono text-xs text-primary md:px-4 md:text-sm"
          >
            {node}
          </motion.div>
          {i < nodes.length - 1 ? (
            <motion.span
              animate={active ? { opacity: [0.3, 1, 0.3], x: [0, 4, 0] } : { opacity: 0.4 }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              className="text-accent"
            >
              →
            </motion.span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export function Architecture() {
  const [activeId, setActiveId] = useState<(typeof FLOWS)[number]['id']>('api')
  const active = FLOWS.find((f) => f.id === activeId) ?? FLOWS[0]

  return (
    <section id="architecture" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8" data-gsap="reveal">
        <SectionHeading
          eyebrow="Architecture"
          title="Interactive system flow showcase"
          description="Explore how API traffic, caches, queues, databases, and WebSockets move through a backend."
          align="center"
        />

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {FLOWS.map((flow) => (
            <button
              key={flow.id}
              type="button"
              onClick={() => setActiveId(flow.id)}
              className={cn(
                'rounded-xl border px-4 py-2 text-sm transition',
                activeId === flow.id
                  ? 'border-primary/50 bg-primary/15 text-primary shadow-[0_0_24px_rgba(59,130,246,0.25)]'
                  : 'border-border text-text-muted hover:text-text',
              )}
            >
              {flow.label}
            </button>
          ))}
        </div>

        <GlassCard hover={false} className="overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <NetworkPulse className="pointer-events-none absolute right-4 top-4 h-20 w-20 opacity-60" />
          <div className="relative">
            <p className="text-center text-sm text-text-muted">{active.description}</p>
            <FlowDiagram nodes={active.nodes} active />
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                { title: 'Latency aware', detail: 'Cache & connection pooling first' },
                { title: 'Failure tolerant', detail: 'Retries, DLQs, graceful degradation' },
                { title: 'Observable', detail: 'Structured logs & clear contracts' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-bg/40 p-4 text-center"
                >
                  <p className="text-sm font-medium text-text">{item.title}</p>
                  <p className="mt-1 text-xs text-text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
