import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-ink-950/60">
      <div className="container-custom py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3" aria-label="Back to top">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-gradient font-display text-sm font-bold text-white shadow-glow">
                {profile.initials}
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">{profile.name}</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-mist-dim">Cloud & Infrastructure</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist-muted">
              Building dependable systems and supporting the people who rely on them. Based in {profile.location}.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-dim">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-mist-muted transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-dim">Say hello</p>
            <a href={`mailto:${profile.email}`} className="mt-4 inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-accent">
              <Mail size={15} className="text-accent" />
              {profile.email}
            </a>
            <div className="mt-5 flex gap-2">
              {profile.socials.map((social) => {
                const Icon = social.icon === 'linkedin' ? Linkedin : Github
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={`Add your ${social.label} URL`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-mist-muted transition-colors hover:border-accent/30 hover:text-accent"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-mist-dim">
            © {new Date().getFullYear()} {profile.name}. Built with React & Node.js.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist-dim transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
