import { Award, BriefcaseBusiness, CloudCog, Layers3, MapPin, Network, Sparkles } from 'lucide-react'
import { profile, stats } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const statIcons = [BriefcaseBusiness, Layers3, Network, Award]

export default function About() {
  return (
    <section id="about" className="section-pad relative border-t border-white/[0.05]">
      <div className="container-custom">
        <SectionHeading
          number="01"
          eyebrow="About me"
          title="Engineering reliability, from the helpdesk to the cloud."
          description="A little about the person behind the terminal — and what drives the work."
        />

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-[15px] leading-[1.9] text-mist-muted">
              <p>{profile.summary}</p>
              <p>
                My path into technology started with a B.Com degree and grew through hands-on certification and
                real-world support work. At Magnus Data Labs, I learned the value of a fast, calm response when
                someone&apos;s workday depends on a working machine. In my lab projects, I learned to think in
                systems — redundancy, failover, monitoring and secure connectivity.
              </p>
              <p>
                I&apos;m most at home where infrastructure meets people: designing something dependable, then
                making sure it actually works for the person on the other side of the screen.
              </p>
            </div>

            <div className="relative mt-8 overflow-hidden rounded-2xl border border-accent/15 bg-accent/[0.05] p-6">
              <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl" aria-hidden="true" />
              <Sparkles size={18} className="relative text-accent" />
              <p className="relative mt-3 font-display text-lg font-medium leading-snug text-white">
                &ldquo;Reliability isn&apos;t an accident. It&apos;s designed, tested and verified.&rdquo;
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.07] pt-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">Based in</p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-mist">
                  <MapPin size={14} className="text-accent" />
                  {profile.location}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">Focus</p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-mist">
                  <CloudCog size={14} className="text-accent" />
                  Cloud · Infrastructure · Support
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 self-start">
            {stats.map((stat, index) => {
              const Icon = statIcons[index]
              return (
                <Reveal key={stat.label} delay={index * 0.08}>
                  <div className="card-base group h-full overflow-hidden p-5 transition-colors duration-300 hover:border-accent/25 sm:p-6">
                    <span className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent/[0.07] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                      <Icon size={18} />
                    </span>
                    <p className="relative mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="relative mt-1 text-xs leading-snug text-mist-muted">{stat.label}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
