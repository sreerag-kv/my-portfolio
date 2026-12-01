import { motion } from 'framer-motion'
import { Cloud, Headset, Monitor, Network, Server, Wrench } from 'lucide-react'
import { skillGroups } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const iconMap = {
  cloud: Cloud,
  network: Network,
  server: Server,
  monitor: Monitor,
  headset: Headset,
  wrench: Wrench,
}

const toneMap = {
  blue: {
    icon: 'bg-accent/10 text-accent ring-accent/20',
    glow: 'bg-accent/10',
    chip: 'hover:border-accent/40',
  },
  cyan: {
    icon: 'bg-accent-cyan/10 text-accent-cyan ring-accent-cyan/20',
    glow: 'bg-accent-cyan/10',
    chip: 'hover:border-accent-cyan/40',
  },
  violet: {
    icon: 'bg-accent-violet/10 text-accent-violet ring-accent-violet/20',
    glow: 'bg-accent-violet/10',
    chip: 'hover:border-accent-violet/40',
  },
}

const spans = [
  'lg:col-span-7 lg:row-span-2',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
]

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative border-t border-white/[0.05]">
      <div className="hero-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-custom relative">
        <SectionHeading
          number="02"
          eyebrow="Technical skills"
          title="The toolkit I bring to every problem."
          description="From the physical layer to the cloud control plane — a broad, practical set of skills built on real environments."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon]
            const tone = toneMap[group.accent]
            const featured = index === 0

            return (
              <Reveal key={group.id} delay={Math.min(index * 0.06, 0.3)} className={spans[index]}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="card-base group relative flex h-full flex-col overflow-hidden p-6 transition-colors duration-300 hover:border-white/[0.16] sm:p-7"
                >
                  <span className={`pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${tone.glow}`} aria-hidden="true" />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-inset ${tone.icon}`}>
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-mist-dim">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {group.title}
                  </h3>
                  <p className="relative mt-2 max-w-md text-sm leading-relaxed text-mist-muted">{group.description}</p>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className={`chip hover:bg-white/[0.07] hover:text-white ${tone.chip}`}>
                        {item}
                      </span>
                    ))}
                  </div>

                  {featured && (
                    <div className="relative mt-auto flex items-center gap-2 border-t border-white/[0.07] pt-6 text-xs text-mist-dim">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Deployed across multiple Availability Zones with automated scaling and monitoring.
                    </div>
                  )}
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
