import { motion } from 'framer-motion'
import { Gauge, ShieldCheck, Sparkles, Store } from 'lucide-react'
import { Reveal, SectionTitle } from '../components/Reveal'
import { Scene } from '../components/Scene'
import type { SceneName } from '../components/Scene'
import { Screen } from '../components/Devices'

const TILES: { scene: SceneName; title: string; text: string; cls: string }[] = [
  { scene: 'caixa', title: 'Caixa moderno', text: 'Atendimento fluido com busca, leitor e atalhos.', cls: 'md:col-span-2 md:row-span-2' },
  { scene: 'computador', title: 'Computador no PDV', text: 'Roda no navegador, sem instalação.', cls: '' },
  { scene: 'loja', title: 'Qualquer estabelecimento', text: 'Cafés, lojas, eventos e quiosques.', cls: '' },
  { scene: 'operador', title: 'Operador focado', text: 'Menos cliques, menos erros.', cls: '' },
  { scene: 'painel', title: 'Painel administrativo', text: 'Números do negócio em tempo real.', cls: '' },
]

const STATS = [
  { icon: Gauge, v: 'Poucos toques', l: 'para fechar uma venda' },
  { icon: Store, v: '1 painel', l: 'para toda a operação' },
  { icon: ShieldCheck, v: 'Perfis', l: 'de acesso por função' },
  { icon: Sparkles, v: 'Tempo real', l: 'estoque e faturamento' },
]

export function Discover() {
  return (
    <section id="conheca" className="section">
      <SectionTitle eyebrow="Conheça o sistema" title={<>Uma solução <span className="text-gradient-brand">completa</span> para quem vende</>}
        subtitle="Do balcão à gestão: o PDV reúne frente de caixa, pagamentos, estoque, vendas, relatórios e usuários em um só lugar." />
      <div className="grid auto-rows-[220px] gap-4 md:grid-cols-4">
        {TILES.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.07} className={t.cls}>
            <motion.div whileHover={{ y: -6 }} className="group relative h-full overflow-hidden rounded-2xl border border-white/10">
              <Scene name={t.scene} className="h-full w-full transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-20 p-5"><h3 className="font-display text-lg font-semibold text-white">{t.title}</h3><p className="mt-1 text-sm text-zinc-300">{t.text}</p></div>
            </motion.div>
          </Reveal>
        ))}
        <Reveal delay={0.35} className="md:col-span-2">
          <div className="relative h-full overflow-hidden rounded-2xl border border-white/10">
            <Screen src="./screens/dashboard.png" alt="Dashboard real do sistema" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
            <div className="absolute bottom-0 p-5"><span className="eyebrow !text-[10px]">Tela real</span><h3 className="mt-2 font-display text-lg font-semibold text-white">Gestão que cabe numa tela</h3></div>
          </div>
        </Reveal>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map(({ icon: I, v, l }, i) => (
          <Reveal key={l} delay={i * 0.08}>
            <div className="card flex items-center gap-4 p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><I size={20} /></span>
              <div><p className="font-display text-xl font-semibold text-white">{v}</p><p className="text-xs text-zinc-400">{l}</p></div></div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
