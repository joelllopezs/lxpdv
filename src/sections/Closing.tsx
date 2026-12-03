import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react'
import { LopexLogo } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { go } from '../components/Nav'
import { CONTACT_URL } from '../config'

export function Closing({ onContact }: { onContact: () => void }) {
  return (
    <section id="contato" className="relative isolate overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[40rem] bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,.45),transparent_65%)]" />
      <div className="grid-bg absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-5xl px-5 py-32 text-center sm:px-8 md:py-44">
        <Reveal><LopexLogo className="mx-auto h-28" /></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
            <span className="text-gradient">Mais controle</span> para sua empresa.<br /><span className="text-gradient-brand">Mais agilidade</span> para sua operação.
          </h2>
        </Reveal>
        <Reveal delay={0.2}><p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">Conheça o PDV de perto e veja como ele pode transformar o seu atendimento.</p></Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {CONTACT_URL
              ? <a href={CONTACT_URL} className="btn-primary px-8 py-4 text-base"><MessageCircle size={18} /> Entrar em contato</a>
              : <button onClick={onContact} className="btn-primary px-8 py-4 text-base"><MessageCircle size={18} /> Entrar em contato</button>}
            <button onClick={() => go('recursos')} className="btn-ghost px-8 py-4 text-base">Conhecer o sistema <ArrowRight size={18} /></button>
          </div>
        </Reveal>
        <p className="mt-20 text-xs text-zinc-600">© {new Date().getFullYear()} LopeX · Apresentação demonstrativa — dados e fluxos de pagamento ilustrativos.</p>
      </div>
    </section>
  )
}

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false)
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[80] grid place-items-center bg-ink-950/80 p-4 backdrop-blur-md">
          <motion.div initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl border border-white/10 bg-ink-800 p-6 text-left shadow-[0_30px_120px_-20px_rgba(139,92,246,.6)]">
            <button aria-label="Fechar" onClick={onClose} className="float-right text-zinc-500 hover:text-white"><X size={18} /></button>
            {sent ? (
              <div className="py-8 text-center"><span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-500"><Check size={28} /></span>
                <p className="font-display text-xl font-semibold text-white">Mensagem registrada!</p><p className="mt-2 text-sm text-zinc-400">Demonstração: nenhum dado foi enviado. Defina CONTACT_URL em src/config.ts para ligar o botão ao seu contato real.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-3">
                <h3 className="font-display text-xl font-semibold text-white">Fale com a LopeX</h3>
                <p className="text-sm text-zinc-400">Conte um pouco sobre o seu negócio.</p>
                {[['Nome', 'text'], ['E-mail ou WhatsApp', 'text']].map(([l, t]) => (
                  <input key={l} required type={t} placeholder={l} className="w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-400/60" />
                ))}
                <textarea rows={3} placeholder="Mensagem" className="w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-400/60" />
                <button className="btn-primary w-full">Enviar</button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
