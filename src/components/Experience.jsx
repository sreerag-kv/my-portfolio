import { ArrowUpRight, BriefcaseBusiness, Check, MapPin } from 'lucide-react'
import { experience } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative border-t border-white/[0.05]">
      <div className="container-custom">
        <SectionHeading
          number="03"
          eyebrow="Experience"
          title="Where I've put the work in."
          description="Hands-on support experience that taught me how to solve problems quickly — and communicate clearly while doing it."
        />

        <div className="relative">
          <div className="absolute bottom-6 left-[15px] top-3 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" aria-hidden="true" />

          {experience.map((job) => (
            <Reveal key={job.company}>
              <div className="relative pb-2 pl-12">
                <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-ink-800 shadow-[0_0_24px_-6px_rgba(79,140,255,0.8)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                </span>

                <div className="card-base group overflow-hidden p-6 transition-colors duration-300 hover:border-accent/20 sm:p-8 lg:p-10">
                  <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/[0.06] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />

                  <div className="relative flex flex-wrap items-start justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                          <BriefcaseBusiness size={17} />
                        </span>
                        <h3 className="text-xl font-semibold text-white sm:text-2xl">{job.role}</h3>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist-muted">
                        <span className="font-medium text-accent-light">{job.company}</span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} className="text-mist-dim" />
                          {job.location}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-mist-dim">{job.employment}</span>
                      </div>
                    </div>

                    <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] tracking-wider text-mist-muted">
                      {job.period}
                    </span>
                  </div>

                  <p className="relative mt-7 max-w-3xl text-[15px] leading-relaxed text-mist">{job.summary}</p>

                  <ul className="relative mt-6 grid gap-3 sm:grid-cols-2">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-mist-muted">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-7 flex flex-wrap gap-2 border-t border-white/[0.07] pt-6">
                    {job.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          <div className="relative pl-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mist-dim transition-colors hover:text-accent"
            >
              Want to know more? Let&apos;s talk
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
