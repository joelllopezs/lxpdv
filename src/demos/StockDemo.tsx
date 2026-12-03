import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, ArrowDownRight, ArrowUpRight, History } from 'lucide-react'
import { PRODUCTS } from '../data/demo'
import { DemoShell } from './DemoShell'

interface Mov { id: number; time: string; name: string; qty: number; type: string }

export function StockDemo() {
  const [stock, setStock] = useState<Record<number, number>>(() => Object.fromEntries(PRODUCTS.slice(0, 7).map((p) => [p.id, p.stock])))
  const [log, setLog] = useState<Mov[]>([
    { id: 1, time: '14:09', name: 'Bolo de Cenoura (fatia)', qty: +36, type: 'Entrada manual' },
    { id: 2, time: '14:31', name: 'Pão de Queijo (6 un)', qty: -4, type: 'Saída por venda' },
  ])
  const rows = PRODUCTS.slice(0, 7)
  const low = rows.filter((p) => stock[p.id] <= p.min)

  const move = (id: number, delta: number) => {
    const p = rows.find((r) => r.id === id)!
    const next = Math.max(0, stock[id] + delta)
    if (next === stock[id]) return
    setStock((s) => ({ ...s, [id]: next }))
    const now = new Date()
    setLog((l) => [{ id: Date.now(), time: now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), name: p.name, qty: next - stock[id], type: delta > 0 ? 'Entrada manual' : 'Saída / ajuste' }, ...l].slice(0, 5))
  }

  return (
    <DemoShell title="PDV · Controle de estoque">
      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <AnimatePresence>
            {low.length > 0 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-3 overflow-hidden">
                <div className="flex items-center gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-100">
                  <AlertTriangle size={16} className="shrink-0 text-amber-300" />
                  <span><b>{low.length} {low.length > 1 ? 'produtos' : 'produto'} com estoque baixo:</b> {low.map((p) => p.name).join(', ')}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <div className="grid grid-cols-[1fr_70px_56px_96px] bg-ink-800 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500"><span>Produto</span><span className="text-right">Saldo</span><span className="text-right">Mín.</span><span /></div>
            {rows.map((p) => {
              const isLow = stock[p.id] <= p.min
              return (
                <div key={p.id} className="grid grid-cols-[1fr_70px_56px_96px] items-center border-t border-white/5 px-4 py-2.5 text-sm">
                  <span className="truncate pr-2 text-white">{p.name}</span>
                  <motion.span key={stock[p.id]} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`text-right font-semibold ${isLow ? 'text-amber-300' : 'text-white'}`}>{stock[p.id]} un</motion.span>
                  <span className="text-right text-zinc-500">{p.min}</span>
                  <span className="flex justify-end gap-1">
                    <button aria-label="Entrada" onClick={() => move(p.id, 10)} className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/30"><ArrowUpRight size={14} /></button>
                    <button aria-label="Saída" onClick={() => move(p.id, -10)} className="grid h-7 w-7 place-items-center rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/30"><ArrowDownRight size={14} /></button>
                  </span>
                </div>
              )
            })}
          </div>
          <p className="mt-2 text-[11px] text-zinc-500">Clique em ↗ para registrar entrada (+10) ou ↘ para saída (−10). O saldo atualiza na hora.</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
          <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold text-white"><History size={15} className="text-violet-300" />Histórico de movimentações</h4>
          <ul className="space-y-2">
            <AnimatePresence initial={false}>
              {log.map((m) => (
                <motion.li key={m.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3 rounded-lg bg-ink-700/50 px-3 py-2">
                  <span className={`grid h-7 w-9 shrink-0 place-items-center rounded-md text-xs font-bold ${m.qty > 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>{m.qty > 0 ? '+' : ''}{m.qty}</span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-xs text-white">{m.name}</span><span className="text-[10px] text-zinc-500">{m.type} · {m.time}</span></span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </DemoShell>
  )
}
