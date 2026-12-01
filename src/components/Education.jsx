import { Award, BadgeCheck, Globe2, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { certification, education, languages, softSkills } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section id="education" className="section-pad relative border-t border-white/[0.05]">
      <div className="container-custom">
        <SectionHeading
          number="05"
          eyebrow="Education & certifications"
          title="The foundation behind the hands-on work."
          description="Academic grounding, professional certification and the people skills that make the technical work land."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card-base group h-full overflow-hidden p-6 transition-colors duration-300 hover:border-accent/20 sm:p-8">
              <span className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-accent/[0.07] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                  <GraduationCap size={20} />
                </span>
                <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-mist-muted">
                  {education.period}
                </span>
              </div>
              <h3 className="relative mt-6 text-xl font-semibold text-white">{education.degree}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-mist">{education.school}</p>
              <p className="relative mt-2 inline-flex items-center gap-1.5 text-xs text-mist-dim">
                <MapPin size={13} />
                {education.location}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-base group h-full overflow-hidden p-6 transition-colors duration-300 hover:border-accent-violet/25 sm:p-8">
              <span className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-accent-violet/[0.09] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-violet/10 text-accent-violet ring-1 ring-inset ring-accent-violet/20">
                  <BadgeCheck size={20} />
                </span>
                <span className="rounded-lg border border-accent-violet/20 bg-accent-violet/10 px-3 py-1.5 font-mono text-[11px] text-accent-violet">
                  {certification.period}
                </span>
              </div>
              <h3 className="relative mt-6 text-xl font-semibold leading-snug text-white">{certification.title}</h3>
              <p className="relative mt-2 flex items-center gap-2 text-sm text-mist">
                <Award size={15} className="text-accent-violet" />
                {certification.issuer}
              </p>
              <span className="relative mt-4 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-mist-muted">
                <Sparkles size={12} className="text-accent-violet" />
                {certification.credential}
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Reveal delay={0.14}>
            <div className="card-base h-full p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-dim">Soft skills</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="card-base h-full p-6 sm:p-7">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-dim">
                <Globe2 size={13} className="text-accent" />
                Languages
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {languages.map((language) => (
                  <span key={language} className="chip">
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
