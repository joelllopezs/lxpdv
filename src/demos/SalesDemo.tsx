import { useState } from 'react'
import { motion } from 'framer-motion'
import { Ban, FileBarChart, Search } from 'lucide-react'
import { brl } from '../data/demo'
import { DemoShell } from './DemoShell'

interface Sale { id: number; time: string; pay: string; op: string; total: number; status: 'Concluída' | 'Cancelada'; items: string }
const INITIAL: Sale[] = [
  { id: 188, time: '09:30', pay: 'PIX', op: 'Marina', total: 35.9, status: 'Concluída', items: '1x Café Gourmet 500g' },
  { id: 187, time: '09:12', pay: 'Crédito', op: 'Marina', total: 62.4, status: 'Concluída', items: '2x Cappuccino · 3x Croissant' },
  { id: 186, time: '08:40', pay: 'Dinheiro', op: 'Carlos', total: 24.4, status: 'Concluída', items: '1x Sanduíche · 1x Suco' },
  { id: 185, time: '08:21', pay: 'Débito', op: 'Carlos', total: 44.95, status: 'Concluída', items: '3x Pão de Queijo · 1x Bolo' },
  { id: 184, time: '08:02', pay: 'PIX', op: 'Marina', total: 18.9, status: 'Concluída', items: '1x Sanduíche Natural' },
]
const BARS = [['Crédito', 49, 'bg-violet-500'], ['Débito', 35, 'bg-sky-400'], ['PIX', 9, 'bg-emerald-400'], ['Dinheiro', 7, 'bg-amber-400']] as const

export function SalesDemo() {
  const [sales, setSales] = useState(INITIAL)
  const [sel, setSel] = useState<number>(188)
  const [q, setQ] = useState('')
  const cur = sales.find((s) => s.id === sel)!
  const shown = sales.filter((s) => `#${s.id} ${s.pay} ${s.op}`.toLowerCase().includes(q.toLowerCase()))
  const valid = sales.filter((s) => s.status === 'Concluída')
  const rev = valid.reduce((a, s) => a + s.total, 0)

  return (
    <DemoShell title="PDV · Gestão de vendas">
      <div className="grid gap-5 p-4 text-left sm:p-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <label className="mb-3 flex items-center gap-2 rounded-xl border border-white/10 bg-ink-800 px-3 py-2 focus-within:border-violet-400/60">
            <Search size={15} className="text-zinc-500" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Consultar transações (nº, pagamento, operador)…" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500" />
          </label>
          <div className="overflow-hidden rounded-xl border border-white/10">
            {shown.map((s) => (
              <button key={s.id} onClick={() => setSel(s.id)} className={`grid w-full grid-cols-[64px_1fr_auto_88px] items-center gap-2 border-b border-white/5 px-4 py-3 text-left text-xs transition last:border-0 ${sel === s.id ? 'bg-violet-500/15' : 'hover:bg-white/5'}`}>
                <span className="font-mono text-zinc-400">#{String(s.id).padStart(6, '0').slice(-4)}</span>
                <span className="truncate text-zinc-300">{s.time} · {s.pay} · {s.op}</span>
                <span className={`font-semibold ${s.status === 'Cancelada' ? 'text-zinc-600 line-through' : 'text-white'}`}>{brl(s.total)}</span>
                <span className={`justify-self-end rounded-full px-2 py-0.5 text-[10px] font-semibold ${s.status === 'Concluída' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>{s.status}</span>
              </button>
            ))}
            {shown.length === 0 && <p className="p-8 text-center text-sm text-zinc-500">Nenhuma transação encontrada.</p>}
          </div>
        </div>
        <div className="space-y-4">
          <motion.div key={cur.id + cur.status} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
            <p className="text-[11px] uppercase tracking-widest text-zinc-500">Detalhe da venda</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">#{String(cur.id).padStart(6, '0')}</p>
            <p className="mt-1 text-xs text-zinc-400">{cur.items}</p>
            <p className="mt-3 font-display text-2xl font-semibold text-white">{brl(cur.total)}</p>
            <button disabled={cur.status === 'Cancelada'} onClick={() => setSales((a) => a.map((s) => (s.id === cur.id ? { ...s, status: 'Cancelada' } : s)))}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-rose-400/30 bg-rose-500/10 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20 disabled:opacity-40">
              <Ban size={14} /> {cur.status === 'Cancelada' ? 'Venda cancelada' : 'Cancelar venda'}
            </button>
          </motion.div>
          <div className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
            <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold text-white"><FileBarChart size={15} className="text-violet-300" />Relatório financeiro</h4>
            <div className="mb-3 flex justify-between text-xs text-zinc-400"><span>Faturamento válido</span><motion.b key={rev} initial={{ color: '#c4b5fd' }} animate={{ color: '#fff' }}>{brl(rev)}</motion.b></div>
            <div className="space-y-2">
              {BARS.map(([n, v, c]) => (
                <div key={n}><div className="mb-1 flex justify-between text-[11px] text-zinc-400"><span>{n}</span><span>{v}%</span></div>
                  <div className="h-1.5 rounded-full bg-white/5"><motion.div initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1 }} className={`h-full rounded-full ${c}`} /></div></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  )
}
