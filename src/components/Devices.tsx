import type { ReactNode } from 'react'

/** Janela de app (barra de título) */
export function Chrome({ children, title = 'PDV', className = '' }: { children: ReactNode; title?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-ink-900 shadow-2xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/5 bg-ink-800 px-3 py-2">
        <i className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <i className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
        <i className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="mx-auto text-[10px] tracking-wide text-zinc-500">{title}</span>
      </div>
      {children}
    </div>
  )
}

export function Screen({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} className="block h-full w-full select-none object-contain object-top" draggable={false} />
}

const glow = 'shadow-[0_40px_120px_-30px_rgba(139,92,246,.55)]'

export function Laptop({ children }: { children: ReactNode }) {
  return (
    <div className={`mx-auto w-full ${glow} rounded-2xl`}>
      <div className="rounded-t-2xl border-[10px] border-b-0 border-[#1d1a28] bg-black ring-1 ring-white/15">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#f5f3ef]">{children}</div>
      </div>
      <div className="relative mx-[-4%] h-3.5 rounded-b-[18px] bg-gradient-to-b from-[#3a3548] to-[#1b1826] ring-1 ring-white/10">
        <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-lg bg-black/40" />
      </div>
    </div>
  )
}

export function Desktop({ children }: { children: ReactNode }) {
  return (
    <div className={`mx-auto w-full ${glow} rounded-2xl`}>
      <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#2a2638] to-[#15131e] p-2.5 pb-0">
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#f5f3ef]">{children}</div>
        <div className="flex h-9 items-center justify-center"><span className="font-display text-[10px] tracking-[.4em] text-zinc-500">LX</span></div>
      </div>
      <div className="mx-auto h-10 w-[14%] bg-gradient-to-b from-[#2a2638] to-[#1a1726]" style={{ clipPath: 'polygon(18% 0,82% 0,100% 100%,0 100%)' }} />
      <div className="mx-auto h-2 w-[30%] rounded-full bg-gradient-to-b from-[#2f2a40] to-[#15131e] ring-1 ring-white/10" />
    </div>
  )
}

export function Tablet({ children }: { children: ReactNode }) {
  return (
    <div className={`mx-auto w-full max-w-[640px] rounded-[2rem] border-[10px] border-[#1d1a28] bg-black ring-1 ring-white/20 ${glow}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-[#f5f3ef]">{children}</div>
    </div>
  )
}

/** Terminal de frente de caixa com display do cliente */
export function PosTerminal({ children }: { children: ReactNode }) {
  return (
    <div className={`mx-auto flex w-full max-w-[760px] items-end justify-center gap-5 ${glow} rounded-3xl`}>
      <div className="w-[74%]">
        <div className="rounded-2xl border-[9px] border-[#1d1a28] bg-black ring-1 ring-white/15">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f5f3ef]">{children}</div>
        </div>
        <div className="mx-auto h-9 w-10 bg-gradient-to-b from-[#2a2638] to-[#1a1726]" />
        <div className="relative mx-auto h-4 w-[62%] rounded-xl bg-gradient-to-b from-[#34304a] to-[#15131e] ring-1 ring-white/10">
          <span className="absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 rounded bg-violet-500/30 blur-sm" />
        </div>
      </div>
      <div className="mb-3 hidden w-[22%] sm:block">
        <div className="rounded-xl border-[6px] border-[#1d1a28] bg-gradient-to-br from-violet-700 to-ink-800 p-3 ring-1 ring-white/15">
          <p className="text-[8px] uppercase tracking-widest text-violet-200/70">Total</p>
          <p className="font-display text-lg font-semibold text-white">R$ 84,80</p>
          <p className="mt-1 text-[8px] text-violet-200/60">Obrigado!</p>
        </div>
        <div className="mx-auto h-6 w-3 bg-[#1a1726]" />
        <div className="mx-auto h-2 w-16 rounded-full bg-[#2a2638]" />
      </div>
    </div>
  )
}

export function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-[210px] rounded-[2.2rem] border-[8px] border-[#1d1a28] bg-black ring-1 ring-white/20">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.6rem] bg-ink-900">{children}</div>
    </div>
  )
}
