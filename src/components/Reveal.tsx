import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children, delay = 0, y = 28, className = '',
}: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({
  eyebrow, title, subtitle, align = 'center',
}: { eyebrow: string; title: ReactNode; subtitle?: string; align?: 'center' | 'left' }) {
  const a = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'
  return (
    <div className={`mb-14 flex max-w-3xl flex-col gap-4 ${a}`}>
      <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}><p className="text-base leading-relaxed text-zinc-400 md:text-lg">{subtitle}</p></Reveal>
      )}
    </div>
  )
}

/** Card com holofote que segue o mouse */
export function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] ${className}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(380px circle at var(--x) var(--y), rgba(139,92,246,.22), transparent 60%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
