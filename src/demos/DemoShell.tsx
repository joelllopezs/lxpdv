import type { ReactNode } from 'react'
import { FlaskConical } from 'lucide-react'

export function DemoShell({ children, title, className = '' }: { children: ReactNode; title: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-[0_30px_100px_-30px_rgba(139,92,246,.5)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/5 bg-ink-800 px-4 py-2.5">
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" /></span>
        <span className="ml-3 text-xs font-medium text-zinc-400">{title}</span>
        <span className="demo-tag ml-auto"><FlaskConical size={11} /> Demo · dados fictícios</span>
      </div>
      {children}
    </div>
  )
}
