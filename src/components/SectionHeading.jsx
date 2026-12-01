import Reveal from './Reveal.jsx'

export default function SectionHeading({ number, eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center'

  return (
    <Reveal className={`mb-12 lg:mb-16 ${centered ? 'text-center' : ''}`}>
      <div className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        <span className="font-mono text-xs text-accent">{number}</span>
        <span className="h-px w-8 bg-accent/40" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="max-w-3xl text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed text-mist-muted ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
