import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { PERMISSIONS, USERS } from '../data/demo'
import { DemoShell } from './DemoShell'

type Matrix = Record<string, boolean[]>
const INITIAL: Matrix = {
  admin: [true, true, true, true, true, true, true],
  gerente: [true, true, true, true, true, true, false],
  operador: [true, false, false, false, false, false, false],
}

export function UsersDemo() {
  const [role, setRole] = useState<(typeof USERS)[number]['id']>('operador')
  const [m, setM] = useState<Matrix>(INITIAL)
  const u = USERS.find((x) => x.id === role)!

  const toggle = (i: number) => {
    if (role === 'admin') return
    setM((s) => ({ ...s, [role]: s[role].map((v, k) => (k === i ? !v : v)) }))
  }

  return (
    <DemoShell title="PDV · Controle de usuários">
      <div className="grid gap-5 p-4 text-left sm:p-6 md:grid-cols-[260px_1fr]">
        <div className="space-y-2">
          {USERS.map((x) => (
            <button key={x.id} onClick={() => setRole(x.id)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${role === x.id ? 'border-violet-400/60 bg-violet-500/15' : 'border-white/10 bg-ink-800/60 hover:bg-white/5'}`}>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br ${x.color} font-display text-sm font-bold text-white`}>{x.name[0]}</span>
              <span><span className="block text-sm font-semibold text-white">{x.name}</span><span className="text-[11px] text-zinc-400">{x.desc}</span></span>
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
          <div className="mb-3 flex items-center gap-2"><ShieldCheck size={16} className="text-violet-300" /><h4 className="font-display text-sm font-semibold text-white">Permissões · {u.name}</h4>
            {role === 'admin' && <span className="ml-auto text-[10px] text-zinc-500">Perfil fixo</span>}</div>
          <ul className="divide-y divide-white/5">
            {PERMISSIONS.map((p, i) => {
              const on = m[role][i]
              return (
                <li key={p} className="flex items-center justify-between py-2.5">
                  <span className={`text-sm ${on ? 'text-white' : 'text-zinc-500'}`}>{p}</span>
                  <button role="switch" aria-checked={on} aria-label={p} onClick={() => toggle(i)} className={`relative h-6 w-11 rounded-full transition ${on ? 'bg-violet-500' : 'bg-white/10'} ${role === 'admin' ? 'cursor-not-allowed opacity-70' : ''}`}>
                    <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow ${on ? 'right-0.5' : 'left-0.5'}`} />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </DemoShell>
  )
}
