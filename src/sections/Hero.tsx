import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, BellRing, CheckCircle2, ChevronDown, Play, TrendingUp } from 'lucide-react'
import { Laptop, Screen } from '../components/Devices'
import { LopexLogo, ProductMark } from '../components/Logo'
import { go } from '../components/Nav'

const SCREENS = [
  { src: './screens/dashboard.png', alt: 'Dashboard administrativo' },
  { src: './screens/pdv.png', alt: 'Frente de caixa' },
  { src: './screens/estoque.png', alt: 'Controle de estoque' },
]

export function Hero() {
  const [i, setI] = useState(0)
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 700], [0, -70])
  const y2 = useTransform(scrollY, [0, 700], [0, 60])
  const rot = useTransform(scrollY, [0, 700], [0, 6])

  useEffect(() => { const t = window.setInterval(() => setI((v) => (v + 1) % SCREENS.length), 3800); return () => window.clearInterval(t) }, [])

  return (
    <section id="inicio" className="relative isolate min-h-screen overflow-hidden pt-16">
      {/* fundo: vídeo real do sistema + luzes */}
      <video className="absolute inset-0 -z-30 h-full w-full scale-110 object-cover opacity-[.22] blur-[3px]" src="./media/painel.mp4" poster="./media/painel.jpg" autoPlay muted loop playsInline />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-ink-950/70 via-ink-950/80 to-ink-950" />
      <div className="absolute -left-40 top-10 -z-10 h-[34rem] w-[34rem] animate-drift rounded-full bg-violet-600/30 blur-[120px]" />
      <div className="absolute -right-32 top-48 -z-10 h-[30rem] w-[30rem] animate-drift rounded-full bg-fuchsia-600/20 blur-[120px] [animation-delay:-6s]" />
      <div className="grid-bg absolute inset-0 -z-10" />

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <ProductMark size="lg" />
            <span className="eyebrow whitespace-nowrap">Ponto de Venda</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Sua operação comercial <span className="text-gradient-brand">em outro nível.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
            Frente de caixa ágil, estoque sempre atualizado e gestão em tempo real — tudo em uma interface rápida, segura e feita para vender mais.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => go('conheca')} className="btn-primary px-7 py-4 text-base">Iniciar apresentação <ArrowRight size={18} /></button>
            <button onClick={() => go('videos')} className="btn-ghost px-7 py-4 text-base"><Play size={16} /> Ver em ação</button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-12 flex items-center gap-4 text-xs text-zinc-500">
            <span>desenvolvido por</span><LopexLogo className="h-12 opacity-90" />
          </motion.div>
        </div>

        {/* mockup */}
        <div className="relative">
          <motion.div style={{ y: y1, rotateX: rot }} initial={{ opacity: 0, scale: 0.9, y: 60 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="[perspective:1400px]">
            <Laptop>
              <AnimatePresence mode="wait">
                <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <Screen {...SCREENS[i]} />
                </motion.div>
              </AnimatePresence>
            </Laptop>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -left-4 top-10 hidden sm:block lg:-left-10">
            <div className="animate-float rounded-2xl border border-white/10 bg-ink-800/90 p-3.5 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/20 text-emerald-300"><CheckCircle2 size={18} /></span>
                <div><p className="text-xs font-semibold text-white">Venda aprovada</p><p className="text-[11px] text-zinc-400">PIX · R$ 84,80</p></div></div>
            </div>
          </motion.div>
          <motion.div style={{ y: y1 }} className="absolute -right-2 bottom-16 hidden sm:block lg:-right-8">
            <div className="animate-float rounded-2xl border border-white/10 bg-ink-800/90 p-3.5 shadow-2xl backdrop-blur [animation-delay:-3s]">
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/20 text-violet-300"><TrendingUp size={18} /></span>
                <div><p className="text-xs font-semibold text-white">Faturamento hoje</p><p className="text-[11px] text-emerald-400">▲ +12,4%</p></div></div>
            </div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -bottom-6 left-10 hidden md:block">
            <div className="animate-float rounded-2xl border border-amber-400/20 bg-ink-800/90 p-3.5 shadow-2xl backdrop-blur [animation-delay:-1.5s]">
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-400/15 text-amber-300"><BellRing size={18} /></span>
                <div><p className="text-xs font-semibold text-white">Estoque baixo</p><p className="text-[11px] text-zinc-400">1 produto no mínimo</p></div></div>
            </div>
          </motion.div>
        </div>
      </div>
      <button onClick={() => go('conheca')} aria-label="Rolar" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-zinc-500 hover:text-white md:block"><ChevronDown /></button>
    </section>
  )
}
