import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Info, Maximize, Pause, Play, RotateCcw } from 'lucide-react'
import { SectionTitle } from '../components/Reveal'

const CLIPS = [
  { id: 'venda', title: 'Venda sendo realizada', desc: 'Busca por categoria, seleção de produtos e carrinho na frente de caixa.' },
  { id: 'painel', title: 'Painel administrativo', desc: 'Faturamento, vendas, ticket médio, gráficos e últimas vendas.' },
  { id: 'estoque', title: 'Controle de estoque', desc: 'Saldo por produto, mínimo configurado e alerta de estoque baixo.' },
  { id: 'produtos', title: 'Catálogo de produtos', desc: 'Cadastro com categoria, preço, estoque e status do produto.' },
  { id: 'bonificacoes', title: 'Consulta de relatórios', desc: 'Relatório de bonificações com filtros por produto e período.' },
]
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function Videos() {
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(0)
  const [rate, setRate] = useState(1)
  const [durs, setDurs] = useState<Record<string, number>>({})
  const ref = useRef<HTMLVideoElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const clip = CLIPS[idx]

  useEffect(() => { const v = ref.current; if (v) v.playbackRate = rate }, [rate, idx])

  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused) void v.play(); else v.pause() }
  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = ref.current; if (!v || !dur) return
    const r = e.currentTarget.getBoundingClientRect(); v.currentTime = ((e.clientX - r.left) / r.width) * dur
  }

  return (
    <section id="videos" className="section">
      <SectionTitle eyebrow="Demonstração em vídeo" title={<>O sistema <span className="text-gradient-brand">em ação</span></>}
        subtitle="Gravações reais da tela do PDV em uso. Escolha um trecho na lista e acompanhe." />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <div ref={wrap} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_40px_120px_-30px_rgba(139,92,246,.55)]">
            <video key={clip.id} ref={ref} src={`./media/${clip.id}.mp4`} poster={`./media/${clip.id}.jpg`} playsInline muted preload="metadata" onClick={toggle}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => { const d = e.currentTarget.duration; setDur(d); setDurs((o) => ({ ...o, [clip.id]: d })); e.currentTarget.playbackRate = rate }}
              onEnded={() => { setPlaying(false); if (idx < CLIPS.length - 1) { setIdx(idx + 1); window.setTimeout(() => void ref.current?.play(), 150) } }}
              className="aspect-[1920/912] w-full cursor-pointer bg-white object-cover" />
            {!playing && (
              <button onClick={toggle} aria-label="Reproduzir" className="absolute inset-0 grid place-items-center bg-ink-950/40 backdrop-blur-[1px]">
                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-violet-500 shadow-[0_0_60px_rgba(139,92,246,.9)]"><span className="absolute inset-0 animate-pulseRing rounded-full bg-violet-500/60" /><Play size={30} fill="white" className="relative ml-1" /></span>
              </button>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/95 to-transparent p-4 pt-12">
              <div onClick={seek} className="group/bar mb-3 h-1.5 cursor-pointer rounded-full bg-white/15 transition-all hover:h-2.5">
                <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400" style={{ width: dur ? `${(t / dur) * 100}%` : 0 }} />
              </div>
              <div className="flex items-center gap-3 text-white">
                <button onClick={toggle} aria-label={playing ? 'Pausar' : 'Reproduzir'} className="hover:text-violet-300">{playing ? <Pause size={20} /> : <Play size={20} />}</button>
                <button onClick={() => { if (ref.current) { ref.current.currentTime = 0; void ref.current.play() } }} aria-label="Reiniciar" className="hover:text-violet-300"><RotateCcw size={17} /></button>
                <span className="font-mono text-xs text-zinc-300">{fmt(t)} / {fmt(dur)}</span>
                <button onClick={() => setRate(rate === 1 ? 1.5 : rate === 1.5 ? 0.5 : 1)} className="ml-auto rounded-md bg-white/10 px-2 py-1 text-xs font-semibold hover:bg-white/20">{rate}x</button>
                <button onClick={() => void wrap.current?.requestFullscreen?.()} aria-label="Tela cheia" className="hover:text-violet-300"><Maximize size={17} /></button>
              </div>
            </div>
          </div>
          <motion.div key={clip.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
            <h3 className="font-display text-2xl font-semibold text-white">{clip.title}</h3>
            <p className="mt-1 text-zinc-400">{clip.desc}</p>
          </motion.div>
        </div>
        <div className="flex flex-col gap-3">
          {CLIPS.map((c, i) => (
            <button key={c.id} onClick={() => { setIdx(i); setPlaying(false); setT(0); window.setTimeout(() => void ref.current?.play(), 150) }}
              className={`group flex gap-3 rounded-xl border p-2.5 text-left transition ${i === idx ? 'border-violet-400/60 bg-violet-500/15' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'}`}>
              <span className="relative w-32 shrink-0 overflow-hidden rounded-lg"><img src={`./media/${c.id}.jpg`} alt="" className="aspect-video w-full object-cover transition group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-ink-950/30"><Play size={16} fill="white" /></span>
                {durs[c.id] && <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[10px]">{fmt(durs[c.id])}</span>}</span>
              <span className="min-w-0 self-center"><span className="block text-sm font-semibold text-white">{c.title}</span><span className="line-clamp-2 text-[11px] text-zinc-400">{c.desc}</span></span>
            </button>
          ))}
          <p className="flex gap-2 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-[11px] leading-relaxed text-amber-100/80"><Info size={14} className="mt-0.5 shrink-0" />
            Trechos da gravação real do sistema. Leitura de código de barras e pagamentos aparecem na demonstração interativa da seção Recursos.</p>
        </div>
      </div>
    </section>
  )
}
