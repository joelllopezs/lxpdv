import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ProductMark } from './Logo'
import { CONTACT_URL } from '../config'

export const SECTIONS = [
  { id: 'inicio', label: 'Início' },
  { id: 'conheca', label: 'Conheça' },
  { id: 'recursos', label: 'Recursos' },
  { id: 'videos', label: 'Vídeos' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'contato', label: 'Contato' },
] as const

export const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export function Nav({ onContact }: { onContact: () => void }) {
  const [active, setActive] = useState<string>('inicio')
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(t.tagName)) return
      const i = SECTIONS.findIndex((s) => s.id === active)
      if (e.key === 'ArrowRight' && i < SECTIONS.length - 1) go(SECTIONS[i + 1].id)
      if (e.key === 'ArrowLeft' && i > 0) go(SECTIONS[i - 1].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink-950/60 backdrop-blur-xl">
        <motion.div style={{ scaleX: w }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-500" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <button onClick={() => go('inicio')} aria-label="Início"><ProductMark /></button>
          <nav className="hidden items-center gap-1 lg:flex">
            {SECTIONS.slice(1, 6).map((s) => (
              <button key={s.id} onClick={() => go(s.id)} className={`rounded-lg px-3 py-2 text-sm transition ${active === s.id ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'}`}>{s.label}</button>
            ))}
          </nav>
          {CONTACT_URL
            ? <a href={CONTACT_URL} className="btn-primary !py-2">Falar com a LopeX</a>
            : <button onClick={onContact} className="btn-primary !py-2">Falar com a LopeX</button>}
        </div>
      </header>
      {/* pontos laterais */}
      <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
        {SECTIONS.map((s) => (
          <button key={s.id} onClick={() => go(s.id)} aria-label={s.label} className="group relative flex items-center justify-end">
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md bg-ink-700 px-2 py-1 text-[11px] text-white opacity-0 transition group-hover:opacity-100">{s.label}</span>
            <span className={`block rounded-full transition-all ${active === s.id ? 'h-6 w-1.5 bg-violet-400 shadow-[0_0_12px_#8b5cf6]' : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/60'}`} />
          </button>
        ))}
      </div>
    </>
  )
}
