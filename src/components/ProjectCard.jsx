import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Layers3 } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const violet = project.accent === 'violet'

  return (
    <Reveal delay={index * 0.12}>
      <article className="card-base group overflow-hidden transition-colors duration-300 hover:border-white/[0.16]">
        <div className="grid lg:grid-cols-2">
          <div className="relative h-60 overflow-hidden bg-ink-950 sm:h-72 lg:h-full lg:min-h-[430px]">
            <img
              src={project.visual}
              alt={`${project.title} architecture illustration`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" aria-hidden="true" />
            <span className="absolute left-5 top-5 rounded-lg border border-white/15 bg-ink-900/75 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur">
              {project.number}
            </span>
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-light">{project.metricLabel}</p>
                <p className="font-display text-2xl font-bold text-white">{project.metric}</p>
              </div>
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                  violet ? 'border-accent-violet/30 bg-accent-violet/15 text-accent-violet' : 'border-accent/30 bg-accent/15 text-accent'
                }`}
              >
                <Layers3 size={18} />
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <p className="eyebrow">{project.subtitle}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{project.title}</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-mist-muted">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent-light transition-colors hover:text-white"
            >
              {open ? 'Hide details' : 'View details'}
              <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={16} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="details"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 border-t border-white/[0.07] pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">What I did</p>
                    <ul className="mt-4 space-y-3">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-mist-muted">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${violet ? 'bg-accent-violet' : 'bg-accent'}`}
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
