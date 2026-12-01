import { motion } from 'framer-motion'
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Check,
  Cloud,
  Download,
  Github,
  Linkedin,
  MapPin,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { profile } from '../data/portfolio.js'

const nodes = [
  { label: 'failover-cluster', sub: 'Windows Server · High availability', status: 'Healthy', value: 92, icon: Server, tone: 'text-accent' },
  { label: 'aws-hybrid-net', sub: '3-tier · Multi-AZ architecture', status: 'Healthy', value: 84, icon: Cloud, tone: 'text-accent-cyan' },
  { label: 'support-queue', sub: 'Magnus Data Labs · End users', status: 'Active', value: 68, icon: Terminal, tone: 'text-accent-violet' },
]

const miniStats = [
  { label: 'Cloud', value: 'AWS · Azure' },
  { label: 'Server', value: 'AD · IIS' },
  { label: 'OS', value: 'RHEL · Win' },
]

const socialIcons = { linkedin: Linkedin, github: Github }

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow-orb left-[-10%] top-[10%] h-[420px] w-[420px] bg-accent/[0.09]" aria-hidden="true" />
      <div className="glow-orb right-[-8%] bottom-[2%] h-[380px] w-[380px] bg-accent-violet/[0.08]" aria-hidden="true" />

      <div className="container-custom relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-accent/25 bg-accent/[0.07] px-4 py-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-accent-light sm:text-[11px]">
                {profile.availability}
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-7 text-[2.7rem] font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="block text-sm font-medium uppercase tracking-[0.24em] text-mist-dim sm:text-base">
              Hello, I&apos;m
            </span>
            <span className="mt-2 block gradient-text">{profile.name}</span>
            <span className="mt-3 block text-2xl font-semibold tracking-tight text-mist sm:text-4xl lg:text-[2.5rem]">
              {profile.role}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-xl text-[15px] leading-[1.85] text-mist-muted"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="btn-ghost">
              Get in Touch
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-mist-muted transition-colors hover:text-white"
            >
              <Download size={15} />
              Résumé
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-mist-dim">
              <MapPin size={14} className="text-accent" />
              {profile.location}
            </span>
            <span className="hidden h-4 w-px bg-white/10 sm:block" />
            <div className="flex items-center gap-2">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.placeholder ? `${social.label} — add your URL` : social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-mist-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-14 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-mist-dim transition-colors hover:text-accent lg:inline-flex"
          >
            Scroll to explore
            <ArrowDown size={14} className="animate-bounce" />
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div className="absolute -inset-5 rounded-full border border-dashed border-white/[0.07] animate-spin-slow" aria-hidden="true" />
          <div className="absolute -inset-12 rounded-full border border-white/[0.025]" aria-hidden="true" />

          <div className="glass relative overflow-hidden rounded-2xl shadow-[0_45px_110px_-45px_rgba(0,0,0,0.95)]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-dim">system / status</span>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
                Live
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">Infrastructure overview</p>
                  <p className="mt-1.5 font-display text-lg font-semibold text-white">All systems operational</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                  <Activity size={19} />
                </span>
              </div>

              <div className="space-y-3">
                {nodes.map((node, index) => {
                  const Icon = node.icon
                  return (
                    <div key={node.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] ${node.tone}`}>
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-mono text-[11px] text-mist">{node.label}</p>
                          <p className="truncate text-[11px] text-mist-dim">{node.sub}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-emerald-300/80">
                          {node.status}
                        </span>
                      </div>
                      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${node.value}%` }}
                          transition={{ duration: 1.1, delay: 0.55 + index * 0.12, ease: 'easeOut' }}
                          className="h-full rounded-full bg-accent-gradient"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {miniStats.map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/[0.06] bg-ink-950/50 px-3 py-3 text-center">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-dim">{item.label}</p>
                    <p className="mt-1 truncate font-display text-xs font-semibold text-mist">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-3 -top-6 hidden items-center gap-2.5 rounded-xl border border-accent/25 bg-ink-800/95 px-3.5 py-2.5 shadow-glow backdrop-blur sm:flex"
          >
            <ShieldCheck size={17} className="text-accent" />
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-mist-dim">Uptime focus</p>
              <p className="font-display text-sm font-semibold text-white">99.9%</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="absolute -bottom-5 -left-4 hidden items-center gap-2.5 rounded-xl border border-accent-violet/25 bg-ink-800/95 px-3.5 py-2.5 shadow-glow-violet backdrop-blur sm:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-violet/15 text-accent-violet">
              <Check size={15} />
            </span>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-mist-dim">Certified</p>
              <p className="font-display text-xs font-semibold text-white">Cloud + AI</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
