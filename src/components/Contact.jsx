import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowUpRight, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const emptyForm = { name: '', email: '', subject: '', message: '' }

// Netlify builds set this flag, so the form posts to Netlify Forms there.
// Locally and on the Express server it keeps using /api/contact.
const useNetlifyForms = import.meta.env.VITE_NETLIFY_FORMS === 'true'

const contactMethods = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: MapPin, label: 'Location', value: profile.location },
]

const socials = [
  { label: 'LinkedIn', icon: Linkedin, href: '#' },
  { label: 'GitHub', icon: Github, href: '#' },
]

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (status === 'error') setStatus('idle')
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email and message.')
      setStatus('error')
      return
    }

    setStatus('loading')

    try {
      let response

      if (useNetlifyForms) {
        // Netlify Forms stores submissions in the Netlify dashboard.
        const body = new URLSearchParams({
          'form-name': 'contact',
          'bot-field': '',
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        })

        response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        })
      } else {
        response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
      }

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setForm(emptyForm)
    } catch (err) {
      setError(err.message || 'Unable to send your message right now.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad relative border-t border-white/[0.05]">
      <div className="glow-orb left-[15%] top-[20%] h-[400px] w-[400px] bg-accent/[0.07]" aria-hidden="true" />
      <div className="container-custom relative">
        <SectionHeading
          number="06"
          eyebrow="Get in touch"
          title="Have a role, a project or just a question? Let's talk."
          description="I'm always open to a good conversation about cloud, infrastructure or IT support. Drop a message and I'll get back to you."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <Reveal>
            <div className="flex h-full flex-col">
              <div className="space-y-3">
                {contactMethods.map((method) => {
                  const Icon = method.icon
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mist-dim">{method.label}</span>
                        <span className="mt-1 block break-words text-sm font-medium text-mist">{method.value}</span>
                      </span>
                      {method.href && <ArrowUpRight size={16} className="ml-auto shrink-0 text-mist-dim transition-colors group-hover:text-accent" />}
                    </>
                  )

                  const classes =
                    'group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:bg-white/[0.04]'

                  return method.href ? (
                    <a key={method.label} href={method.href} className={classes}>
                      {content}
                    </a>
                  ) : (
                    <div key={method.label} className={classes}>
                      {content}
                    </div>
                  )
                })}
              </div>

              <div className="mt-5 rounded-xl border border-accent/20 bg-accent/[0.05] p-5">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-light">Currently available</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-mist-muted">
                  Looking for an entry-level role in cloud computing, IT support or network support — and open to
                  interesting conversations in the meantime.
                </p>
              </div>

              <div className="mt-5 flex gap-2">
                {socials.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      title={`Add your ${social.label} URL`}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-mist-muted transition-colors hover:border-accent/30 hover:text-white"
                    >
                      <Icon size={14} />
                      {social.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              name="contact"
              onSubmit={submit}
              className="card-base overflow-hidden p-6 sm:p-8"
              noValidate
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don&apos;t fill this out: <input name="bot-field" />
                </label>
              </p>
              <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/[0.07] pb-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">Send a message</h3>
                  <p className="mt-1 text-sm text-mist-muted">Fill in the details and I&apos;ll be in touch.</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                  <Send size={18} />
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-medium text-mist">
                    Your name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-white/[0.09] bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-mist-dim transition-colors focus:border-accent/50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-medium text-mist">
                    Email address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-white/[0.09] bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-mist-dim transition-colors focus:border-accent/50"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="mb-2 block text-xs font-medium text-mist">
                  Subject <span className="font-normal text-mist-dim">(optional)</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={update}
                  placeholder="What's this about?"
                  className="w-full rounded-xl border border-white/[0.09] bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-mist-dim transition-colors focus:border-accent/50"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-xs font-medium text-mist">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update}
                  placeholder="Tell me a little about what you have in mind..."
                  className="w-full resize-none rounded-xl border border-white/[0.09] bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-mist-dim transition-colors focus:border-accent/50"
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {status === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-5 flex items-center gap-2 rounded-xl border border-red-400/25 bg-red-400/[0.07] px-4 py-3 text-sm text-red-300"
                    role="alert"
                  >
                    <AlertCircle size={16} className="shrink-0" />
                    {error}
                  </motion.div>
                )}
                {status === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-3 text-sm text-emerald-300"
                    role="status"
                  >
                    <CheckCircle2 size={16} className="shrink-0" />
                    Thanks! Your message has been sent. I&apos;ll be in touch soon.
                  </motion.div>
                )}
              </AnimatePresence>

              <button type="submit" disabled={status === 'loading'} className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60">
                {status === 'loading' ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
