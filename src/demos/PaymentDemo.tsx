import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Banknote, Check, CreditCard, Landmark, QrCode, Split, Wifi } from 'lucide-react'
import { brl } from '../data/demo'
import { DemoShell } from './DemoShell'

const TOTAL = 84.8
const TABS = [
  { id: 'dinheiro', label: 'Dinheiro', icon: Banknote },
  { id: 'pix', label: 'PIX', icon: QrCode },
  { id: 'credito', label: 'Crédito', icon: CreditCard },
  { id: 'debito', label: 'Débito', icon: Landmark },
  { id: 'dividido', label: 'Dividido', icon: Split },
] as const
type Tab = (typeof TABS)[number]['id']

function Approved({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-2 py-6">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-500 shadow-[0_0_40px_rgba(16,185,129,.6)]"><Check size={28} /></span>
      <p className="font-display text-lg font-semibold text-white">{text}</p>
    </motion.div>
  )
}

function Qr({ seed = 7 }: { seed?: number }) {
  const n = 21
  const cells: boolean[] = []
  let s = seed
  for (let i = 0; i < n * n; i++) { s = (s * 9301 + 49297) % 233280; cells.push(s / 233280 > 0.52) }
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7)
  const ring = (x: number, y: number) => {
    const fx = x < 7 ? x : x >= n - 7 ? x - (n - 7) : -1
    const fy = y < 7 ? y : y >= n - 7 ? y - (n - 7) : -1
    if (fx < 0 || fy < 0) return false
    return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4)
  }
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="h-40 w-40 rounded-xl bg-white p-2 text-ink-950" shapeRendering="crispEdges">
      {cells.map((on, i) => {
        const x = i % n, y = Math.floor(i / n)
        const f = finder(x, y)
        if (f ? !ring(x, y) : !on) return null
        return <rect key={i} x={x} y={y} width={1} height={1} fill="currentColor" />
      })}
    </svg>
  )
}

export function PaymentDemo() {
  const [tab, setTab] = useState<Tab>('pix')
  const [received, setReceived] = useState(100)
  const [paid, setPaid] = useState(false)
  const [parc, setParc] = useState(3)
  const [split, setSplit] = useState(50)

  useEffect(() => { setPaid(false) }, [tab])
  useEffect(() => {
    if (tab !== 'pix' || paid) return
    const t = window.setTimeout(() => setPaid(true), 3200)
    return () => window.clearTimeout(t)
  }, [tab, paid])

  const troco = Math.max(0, received - TOTAL)
  const part1 = +(TOTAL * split / 100).toFixed(2)

  return (
    <DemoShell title="PDV · Formas de pagamento">
      <div className="p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-500">Total da venda</p>
            <p className="font-display text-3xl font-semibold text-white">{brl(TOTAL)}</p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-ink-800 p-1">
            {TABS.map(({ id, label, icon: I }) => (
              <button key={id} onClick={() => setTab(id)} className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${tab === id ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
                {tab === id && <motion.span layoutId="paytab" className="absolute inset-0 rounded-lg bg-violet-500" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <I size={14} className="relative" /><span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[300px] rounded-2xl border border-white/10 bg-ink-800/60 p-5">
          <AnimatePresence mode="wait">
            <motion.div key={tab + String(paid)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              {paid ? <Approved text={tab === 'pix' ? 'PIX recebido!' : 'Pagamento aprovado!'} /> : (
                <>
                  {tab === 'dinheiro' && (
                    <div className="mx-auto max-w-sm space-y-4">
                      <label className="block text-xs text-zinc-400">Valor recebido
                        <input type="number" value={received} onChange={(e) => setReceived(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 font-display text-2xl text-white outline-none focus:border-violet-400/60" />
                      </label>
                      <div className="flex gap-2">{[50, 100, 200].map((v) => <button key={v} onClick={() => setReceived(v)} className="flex-1 rounded-lg bg-white/5 py-2 text-xs font-semibold text-white hover:bg-white/10">R$ {v}</button>)}</div>
                      <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 px-4 py-3 ring-1 ring-emerald-400/20">
                        <span className="text-sm text-emerald-200">Troco</span>
                        <span className="font-display text-2xl font-semibold text-emerald-300">{brl(troco)}</span>
                      </div>
                      <button disabled={received < TOTAL} onClick={() => setPaid(true)} className="btn-primary w-full disabled:opacity-40">Confirmar recebimento</button>
                    </div>
                  )}
                  {tab === 'pix' && (
                    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-10">
                      <div className="relative"><Qr /><span className="absolute -inset-2 rounded-2xl ring-2 ring-violet-400/50" /></div>
                      <div className="text-center sm:text-left">
                        <p className="font-display text-lg font-semibold text-white">Pague com PIX</p>
                        <p className="mt-1 max-w-[16rem] text-xs text-zinc-400">Aponte a câmera do app do banco. A confirmação chega em segundos e a venda é finalizada automaticamente.</p>
                        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-400/10 px-3 py-1.5 text-xs text-amber-200 ring-1 ring-amber-400/20"><span className="h-2 w-2 animate-pulse rounded-full bg-amber-300" />Aguardando pagamento…</p>
                        <p className="mt-3 text-[10px] text-zinc-600">QR ilustrativo — nenhuma cobrança real é gerada.</p>
                      </div>
                    </div>
                  )}
                  {tab === 'credito' && (
                    <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-10">
                      <motion.div initial={{ rotateY: -50 }} animate={{ rotateY: 0 }} transition={{ type: 'spring', stiffness: 80 }} className="relative h-44 w-72 rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-indigo-800 p-5 shadow-[0_20px_60px_-15px_rgba(139,92,246,.8)]">
                        <Wifi size={20} className="rotate-90 text-white/70" />
                        <div className="mt-6 h-8 w-11 rounded-md bg-gradient-to-br from-amber-200 to-amber-500" />
                        <p className="mt-4 font-mono text-lg tracking-[.18em] text-white">•••• •••• •••• 4242</p>
                        <p className="mt-1 text-[10px] uppercase tracking-widest text-white/70">Cliente Demonstração</p>
                      </motion.div>
                      <div className="w-full max-w-[14rem] space-y-3">
                        <label className="block text-xs text-zinc-400">Parcelas
                          <select value={parc} onChange={(e) => setParc(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/10 bg-ink-900 px-3 py-2.5 text-sm text-white outline-none">
                            {[1, 2, 3, 4, 6, 10].map((n) => <option key={n} value={n}>{n}x de {brl(TOTAL / n)}</option>)}
                          </select>
                        </label>
                        <button onClick={() => setPaid(true)} className="btn-primary w-full">Aprovar crédito</button>
                      </div>
                    </div>
                  )}
                  {tab === 'debito' && (
                    <div className="flex flex-col items-center gap-3 py-4 text-center">
                      <div className="relative grid h-20 w-20 place-items-center rounded-full bg-violet-500/20"><span className="absolute inset-0 animate-pulseRing rounded-full bg-violet-500/40" /><Wifi size={30} className="rotate-90 text-violet-200" /></div>
                      <p className="font-display text-lg font-semibold text-white">Aproxime ou insira o cartão</p>
                      <p className="text-xs text-zinc-400">Terminal aguardando o cliente</p>
                      <button onClick={() => setPaid(true)} className="btn-primary mt-2">Simular aprovação</button>
                    </div>
                  )}
                  {tab === 'dividido' && (
                    <div className="mx-auto max-w-md space-y-5">
                      <p className="text-center text-xs text-zinc-400">Divida o total entre duas formas de pagamento</p>
                      <input type="range" min={10} max={90} step={5} value={split} onChange={(e) => setSplit(Number(e.target.value))} className="w-full accent-violet-500" aria-label="Divisão do pagamento" />
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-white/10 bg-ink-900 p-4"><Banknote size={18} className="text-emerald-300" /><p className="mt-2 text-xs text-zinc-400">Dinheiro</p><p className="font-display text-xl font-semibold text-white">{brl(part1)}</p></div>
                        <div className="rounded-xl border border-white/10 bg-ink-900 p-4"><QrCode size={18} className="text-violet-300" /><p className="mt-2 text-xs text-zinc-400">PIX</p><p className="font-display text-xl font-semibold text-white">{brl(TOTAL - part1)}</p></div>
                      </div>
                      <button onClick={() => setPaid(true)} className="btn-primary w-full">Confirmar pagamento dividido</button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </DemoShell>
  )
}
