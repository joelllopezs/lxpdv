import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Banknote, Check, CreditCard, Landmark, Minus, Plus, QrCode, ScanBarcode, Search, Trash2, X, Zap } from 'lucide-react'
import { CATEGORIES, PRODUCTS, brl } from '../data/demo'
import type { Category } from '../data/demo'
import { Barcode } from '../components/Barcode'
import { DemoShell } from './DemoShell'

type Stage = 'cart' | 'pay' | 'proc' | 'done'
const METHODS = [
  { id: 'Dinheiro', icon: Banknote },
  { id: 'PIX', icon: QrCode },
  { id: 'Crédito', icon: CreditCard },
  { id: 'Débito', icon: Landmark },
]

export function PosDemo() {
  const [cat, setCat] = useState<Category | 'Todos'>('Todos')
  const [q, setQ] = useState('')
  const [cart, setCart] = useState<Record<number, number>>({ 2: 1, 5: 2 })
  const [discount, setDiscount] = useState(0)
  const [scan, setScan] = useState<null | (typeof PRODUCTS)[number]>(null)
  const [toast, setToast] = useState('')
  const [stage, setStage] = useState<Stage>('cart')
  const [method, setMethod] = useState('')
  const [sale, setSale] = useState(189)
  const nextScan = useRef(0)

  const list = useMemo(
    () => PRODUCTS.filter((p) => (cat === 'Todos' || p.cat === cat) && (p.name.toLowerCase().includes(q.toLowerCase()) || p.code.includes(q))),
    [cat, q],
  )
  const items = PRODUCTS.filter((p) => cart[p.id])
  const subtotal = items.reduce((s, p) => s + p.price * cart[p.id], 0)
  const total = Math.max(0, subtotal - discount)

  const add = (id: number, n = 1) => setCart((c) => {
    const v = (c[id] ?? 0) + n
    const next = { ...c }
    if (v <= 0) delete next[id]; else next[id] = v
    return next
  })

  const flash = (m: string) => { setToast(m); window.setTimeout(() => setToast(''), 1800) }

  const startScan = () => {
    if (scan) return
    const p = PRODUCTS[[10, 0, 6, 8, 1, 3][nextScan.current++ % 6]]
    setScan(p)
    window.setTimeout(() => { add(p.id); setScan(null); flash(`Bipado · ${p.name}`) }, 1500)
  }

  const onSearchKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') return
    const p = PRODUCTS.find((x) => x.code === q.trim())
    if (p) { add(p.id); setQ(''); flash(`Código lido · ${p.name}`) }
  }

  const pay = (m: string) => {
    setMethod(m); setStage('proc')
    window.setTimeout(() => setStage('done'), 1300)
  }
  const reset = () => { setCart({}); setDiscount(0); setStage('cart'); setSale((s) => s + 1) }

  return (
    <DemoShell title="PDV · Frente de caixa">
      <div className="relative grid min-h-[520px] gap-0 text-left md:grid-cols-[1fr_320px]">
        {/* catálogo */}
        <div className="p-4">
          <div className="flex gap-2">
            <label className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-ink-800 px-3 py-2 focus-within:border-violet-400/60">
              <Search size={15} className="text-zinc-500" />
              <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onSearchKey} placeholder="Buscar produto ou digitar código…"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500" />
            </label>
            <button onClick={startScan} className="flex items-center gap-2 rounded-xl bg-violet-500/15 px-3 text-xs font-semibold text-violet-200 ring-1 ring-violet-400/30 transition hover:bg-violet-500/25">
              <ScanBarcode size={16} /> <span className="hidden sm:inline">Ler código de barras</span>
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(['Todos', ...CATEGORIES] as const).map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${cat === c ? 'bg-violet-500 text-white' : 'bg-white/5 text-zinc-400 hover:bg-white/10'}`}>{c}</button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {list.map((p) => (
              <motion.button layout key={p.id} whileTap={{ scale: 0.95 }} onClick={() => add(p.id)}
                className="group rounded-xl border border-white/10 bg-ink-800 p-3 text-left transition hover:border-violet-400/50 hover:bg-ink-700">
                <p className="line-clamp-2 min-h-[2.5rem] text-[13px] font-medium leading-tight text-white">{p.name}</p>
                <div className="mt-2 flex items-end justify-between">
                  <span className="font-display text-sm font-semibold text-violet-300">{brl(p.price)}</span>
                  <span className="text-[10px] text-zinc-500">{p.stock} un</span>
                </div>
              </motion.button>
            ))}
            {list.length === 0 && <p className="col-span-full py-10 text-center text-sm text-zinc-500">Nenhum produto encontrado.</p>}
          </div>
        </div>

        {/* carrinho */}
        <aside className="flex flex-col border-t border-white/10 bg-ink-800/60 p-4 md:border-l md:border-t-0">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="font-display text-sm font-semibold text-white">Venda #{String(sale).padStart(6, '0')}</h4>
            <span className="text-[11px] text-zinc-500">{items.reduce((s, p) => s + cart[p.id], 0)} itens</span>
          </div>
          <div className="min-h-[170px] flex-1 space-y-2 overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {items.map((p) => (
                <motion.div key={p.id} layout initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24, height: 0 }}
                  className="rounded-xl border border-white/10 bg-ink-700/60 p-2.5">
                  <div className="flex justify-between gap-2 text-xs">
                    <span className="line-clamp-1 font-medium text-white">{p.name}</span>
                    <span className="font-semibold text-white">{brl(p.price * cart[p.id])}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <button aria-label="Diminuir" onClick={() => add(p.id, -1)} className="grid h-6 w-6 place-items-center rounded-md bg-white/5 hover:bg-white/10"><Minus size={12} /></button>
                      <span className="w-7 text-center text-xs font-semibold text-white">{cart[p.id]}</span>
                      <button aria-label="Aumentar" onClick={() => add(p.id, 1)} className="grid h-6 w-6 place-items-center rounded-md bg-white/5 hover:bg-white/10"><Plus size={12} /></button>
                    </div>
                    <span className="text-[10px] text-zinc-500">{brl(p.price)} cada</span>
                    <button aria-label="Remover" onClick={() => add(p.id, -cart[p.id])} className="text-rose-400/80 hover:text-rose-300"><Trash2 size={14} /></button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {items.length === 0 && <p className="py-12 text-center text-xs text-zinc-500">Carrinho vazio.<br />Toque em um produto ou leia um código.</p>}
          </div>
          <div className="mt-3 space-y-2 border-t border-white/10 pt-3 text-xs">
            <div className="flex justify-between text-zinc-400"><span>Subtotal</span><span>{brl(subtotal)}</span></div>
            <div className="flex items-center justify-between text-zinc-400">
              <span>Desconto (R$)</span>
              <input type="number" min={0} value={discount || ''} placeholder="0,00" onChange={(e) => setDiscount(Math.min(subtotal, Math.max(0, Number(e.target.value))))}
                className="w-20 rounded-md border border-white/10 bg-ink-900 px-2 py-1 text-right text-white outline-none focus:border-violet-400/60" />
            </div>
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-sm font-semibold text-white">Total</span>
              <motion.span key={total} initial={{ scale: 1.15, color: '#c4b5fd' }} animate={{ scale: 1, color: '#ffffff' }} className="font-display text-2xl font-semibold">{brl(total)}</motion.span>
            </div>
            <button disabled={!items.length} onClick={() => setStage('pay')} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40">
              <Zap size={16} /> Finalizar venda
            </button>
            <button onClick={() => { setCart({}); setDiscount(0) }} className="w-full text-center text-[11px] text-zinc-500 hover:text-zinc-300">Limpar carrinho</button>
          </div>
        </aside>

        {/* leitor de código de barras */}
        <AnimatePresence>
          {scan && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 grid place-items-center bg-ink-950/85 backdrop-blur-sm">
              <div className="w-72">
                <div className="relative overflow-hidden rounded-2xl border-2 border-violet-400/70 bg-white p-6 shadow-[0_0_60px_rgba(139,92,246,.5)]">
                  <Barcode code={scan.code} className="h-24 w-full text-ink-950" />
                  <p className="mt-2 text-center font-mono text-xs tracking-[.25em] text-ink-900">{scan.code}</p>
                  <span className="absolute left-0 right-0 h-0.5 animate-scan bg-rose-500 shadow-[0_0_14px_3px_rgba(244,63,94,.9)]" />
                </div>
                <p className="mt-4 text-center text-xs text-violet-200">Lendo código de barras…</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* toast */}
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="absolute bottom-4 left-4 z-30 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-200 backdrop-blur">
              <Check size={14} /> {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* pagamento / conclusão */}
        <AnimatePresence>
          {stage !== 'cart' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 grid place-items-center bg-ink-950/90 p-4 backdrop-blur-md">
              <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-sm rounded-2xl border border-white/10 bg-ink-800 p-5 text-center">
                {stage === 'pay' && (
                  <>
                    <button aria-label="Fechar" onClick={() => setStage('cart')} className="float-right text-zinc-500 hover:text-white"><X size={16} /></button>
                    <p className="text-xs uppercase tracking-widest text-zinc-500">Total a pagar</p>
                    <p className="font-display text-4xl font-semibold text-white">{brl(total)}</p>
                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      {METHODS.map(({ id, icon: I }) => (
                        <button key={id} onClick={() => pay(id)} className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-ink-700/60 py-4 text-sm font-medium text-white transition hover:border-violet-400/60 hover:bg-violet-500/15">
                          <I size={22} className="text-violet-300" /> {id}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {stage === 'proc' && (
                  <div className="py-8">
                    <div className="relative mx-auto mb-5 h-14 w-14"><span className="absolute inset-0 animate-pulseRing rounded-full bg-violet-500/50" /><span className="absolute inset-0 grid place-items-center rounded-full bg-violet-500"><CreditCard size={22} /></span></div>
                    <p className="text-sm text-zinc-300">Processando {method}…</p>
                  </div>
                )}
                {stage === 'done' && (
                  <div className="py-2">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 shadow-[0_0_40px_rgba(16,185,129,.6)]"><Check size={28} /></motion.div>
                    <p className="font-display text-xl font-semibold text-white">Venda concluída!</p>
                    <p className="mt-1 text-xs text-zinc-400">#{String(sale).padStart(6, '0')} · {method} · {brl(total)}</p>
                    <div className="mt-4 rounded-lg border border-dashed border-white/15 p-3 text-left font-mono text-[10px] leading-relaxed text-zinc-400">
                      {items.map((p) => <div key={p.id} className="flex justify-between"><span>{cart[p.id]}x {p.name.slice(0, 22)}</span><span>{brl(p.price * cart[p.id])}</span></div>)}
                      <div className="mt-1 flex justify-between border-t border-white/10 pt-1 text-white"><span>TOTAL</span><span>{brl(total)}</span></div>
                    </div>
                    <button onClick={reset} className="btn-primary mt-4 w-full">Nova venda</button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DemoShell>
  )
}
