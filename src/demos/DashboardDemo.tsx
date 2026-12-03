import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { Receipt, ShoppingBag, TrendingUp } from 'lucide-react'
import { brl } from '../data/demo'
import { DemoShell } from './DemoShell'

const RANGES = {
  Hoje: { days: ['08h', '10h', '12h', '14h', '16h', '18h', '20h'], vals: [220, 540, 980, 760, 640, 1120, 880], sales: 46, },
  '7 dias': { days: ['Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom', 'Seg'], vals: [1240, 1810, 1530, 2290, 3480, 4120, 2760], sales: 171 },
  '30 dias': { days: ['S1', 'S2', 'S3', 'S4', 'S5'], vals: [11200, 14800, 13100, 17650, 9400], sales: 702 },
} as const
type R = keyof typeof RANGES

const TOP = [['Cappuccino Cremoso', 92], ['Café Gourmet 500g', 78], ['Pão de Queijo', 64], ['Croissant', 51], ['Espresso Duplo', 44]] as const
const PAY = [['Crédito', 49, '#8b5cf6'], ['Débito', 35, '#38bdf8'], ['PIX', 9, '#34d399'], ['Dinheiro', 7, '#fbbf24']] as const

function Count({ value, money = false }: { value: number; money?: boolean }) {
  const mv = useMotionValue(0)
  const txt = useTransform(mv, (v) => (money ? brl(v) : Math.round(v).toLocaleString('pt-BR')))
  useEffect(() => { const c = animate(mv, value, { duration: 1.2, ease: 'easeOut' }); return () => c.stop() }, [value, mv])
  return <motion.span>{txt}</motion.span>
}

export function DashboardDemo() {
  const [range, setRange] = useState<R>('7 dias')
  const d = RANGES[range]
  const total = d.vals.reduce((a, b) => a + b, 0)
  const max = Math.max(...d.vals)
  let acc = 0
  const circ = 2 * Math.PI * 38

  return (
    <DemoShell title="PDV · Dashboard administrativo">
      <div className="p-4 text-left sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div><h4 className="font-display text-lg font-semibold text-white">Visão geral da loja</h4><p className="text-xs text-zinc-500">Indicadores em tempo real</p></div>
          <div className="flex rounded-xl bg-ink-800 p-1">
            {(Object.keys(RANGES) as R[]).map((r) => (
              <button key={r} onClick={() => setRange(r)} className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold ${range === r ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
                {range === r && <motion.span layoutId="rng" className="absolute inset-0 rounded-lg bg-violet-500" />}<span className="relative">{r}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { l: 'Faturamento', i: TrendingUp, v: <Count value={total} money />, c: 'text-violet-300' },
            { l: 'Quantidade de vendas', i: ShoppingBag, v: <Count value={d.sales} />, c: 'text-sky-300' },
            { l: 'Ticket médio', i: Receipt, v: <Count value={total / d.sales} money />, c: 'text-emerald-300' },
          ].map(({ l, i: I, v, c }) => (
            <div key={l} className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">{l}<I size={15} className={c} /></div>
              <p className="mt-2 font-display text-2xl font-semibold text-white">{v}</p>
              <p className="mt-1 text-[11px] text-emerald-400">▲ +12,4% vs. período anterior</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
            <p className="mb-4 text-sm font-semibold text-white">Faturamento por período</p>
            <div className="flex h-44 items-end gap-2.5">
              {d.vals.map((v, i) => (
                <div key={range + i} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[10px] text-zinc-400 opacity-0 transition group-hover:opacity-100">{brl(v)}</span>
                  <motion.div initial={{ height: 0 }} animate={{ height: `${(v / max) * 100}%` }} transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full rounded-t-md bg-gradient-to-t from-violet-700 to-violet-400 shadow-[0_0_20px_rgba(139,92,246,.35)] transition group-hover:brightness-125" />
                  <span className="text-[10px] text-zinc-500">{d.days[i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
            <p className="mb-3 text-sm font-semibold text-white">Formas de pagamento</p>
            <div className="flex items-center gap-4">
              <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90">
                <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="14" />
                {PAY.map(([n, v, c]) => {
                  const len = (v / 100) * circ; const off = (acc / 100) * circ; acc += v
                  return <motion.circle key={n} cx="50" cy="50" r="38" fill="none" stroke={c} strokeWidth="14" strokeDasharray={`${len} ${circ}`} strokeDashoffset={-off}
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
                })}
              </svg>
              <ul className="space-y-1.5 text-xs">{PAY.map(([n, v, c]) => <li key={n} className="flex items-center gap-2 text-zinc-300"><i className="h-2 w-2 rounded-full" style={{ background: c }} />{n} <b className="ml-auto text-white">{v}%</b></li>)}</ul>
            </div>
          </div>
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-ink-800/60 p-4">
          <p className="mb-3 text-sm font-semibold text-white">Produtos mais vendidos</p>
          <div className="space-y-2.5">
            {TOP.map(([n, v]) => (
              <div key={n} className="flex items-center gap-3 text-xs"><span className="w-36 truncate text-zinc-300">{n}</span>
                <div className="h-2 flex-1 rounded-full bg-white/5"><motion.div initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1 }} className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400" /></div>
                <span className="w-10 text-right font-semibold text-white">{v} un</span></div>
            ))}
          </div>
        </div>
      </div>
    </DemoShell>
  )
}
