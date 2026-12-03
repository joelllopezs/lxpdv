import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Laptop as LaptopIcon, Maximize2, Monitor, ReceiptText, Tablet as TabletIcon, X } from 'lucide-react'
import { SectionTitle } from '../components/Reveal'
import { Desktop, Laptop, PosTerminal, Screen, Tablet } from '../components/Devices'

const DEVICES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, C: Desktop },
  { id: 'notebook', label: 'Notebook', icon: LaptopIcon, C: Laptop },
  { id: 'tablet', label: 'Tablet', icon: TabletIcon, C: Tablet },
  { id: 'caixa', label: 'Frente de caixa', icon: ReceiptText, C: PosTerminal },
] as const

const SHOTS = [
  { src: './screens/dashboard.png', label: 'Dashboard' },
  { src: './screens/pdv.png', label: 'Frente de caixa' },
  { src: './screens/estoque.png', label: 'Estoque' },
  { src: './screens/movimentacoes.png', label: 'Movimentações' },
  { src: './screens/produtos.png', label: 'Produtos' },
]

export function Gallery() {
  const [d, setD] = useState(0)
  const [s, setS] = useState(0)
  const [zoom, setZoom] = useState(false)
  const Dev = DEVICES[d].C

  useEffect(() => {
    if (!zoom) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [zoom])

  return (
    <section id="galeria" className="section">
      <SectionTitle eyebrow="Experiência visual" title={<>Em qualquer <span className="text-gradient-brand">dispositivo</span></>}
        subtitle="Telas reais do sistema em funcionamento. Troque o dispositivo e a tela exibida — clique na imagem para ampliar." />
      <div className="mb-8 flex justify-center">
        <div className="flex flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
          {DEVICES.map(({ id, label, icon: I }, i) => (
            <button key={id} onClick={() => setD(i)} className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${d === i ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
              {d === i && <motion.span layoutId="devtab" className="absolute inset-0 rounded-xl bg-violet-500" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <I size={16} className="relative" /><span className="relative">{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="relative mx-auto max-w-4xl py-6">
        <div className="absolute inset-x-10 top-1/2 -z-10 h-64 -translate-y-1/2 rounded-full bg-violet-600/25 blur-[100px]" />
        <AnimatePresence mode="wait">
          <motion.div key={DEVICES[d].id} initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.97 }} transition={{ duration: 0.45 }} className="group relative cursor-zoom-in" onClick={() => setZoom(true)}>
            <Dev>
              <AnimatePresence mode="wait">
                <motion.div key={s} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Screen src={SHOTS[s].src} alt={SHOTS[s].label} />
                </motion.div>
              </AnimatePresence>
            </Dev>
            <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ink-950/70 opacity-0 transition group-hover:opacity-100"><Maximize2 size={15} /></span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mx-auto mt-6 grid max-w-3xl grid-cols-5 gap-2.5">
        {SHOTS.map((x, i) => (
          <button key={x.src} onClick={() => setS(i)} className={`overflow-hidden rounded-xl border-2 transition ${s === i ? 'border-violet-400 shadow-[0_0_24px_rgba(139,92,246,.6)]' : 'border-white/10 opacity-60 hover:opacity-100'}`}>
            <img src={x.src} alt={x.label} className="aspect-video w-full object-cover object-top" />
            <span className="block bg-ink-800 py-1 text-[10px] font-medium text-zinc-300">{x.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {zoom && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(false)} className="fixed inset-0 z-[70] grid cursor-zoom-out place-items-center bg-ink-950/95 p-4 backdrop-blur-md">
            <button aria-label="Fechar" className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X size={18} /></button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={SHOTS[s].src} alt={SHOTS[s].label} className="max-h-[88vh] max-w-full rounded-xl shadow-[0_0_100px_rgba(139,92,246,.4)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
