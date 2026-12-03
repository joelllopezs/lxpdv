export function LxMark({ className = 'h-8' }: { className?: string }) {
  return <img src="./brand/lx-mark.png" alt="LX" className={`w-auto select-none ${className}`} draggable={false} />
}

export function LopexLogo({ className = 'h-24' }: { className?: string }) {
  return <img src="./brand/lopex.png" alt="LopeX" className={`w-auto select-none ${className}`} draggable={false} />
}

/** Marca do produto: LX + wordmark PDV */
export function ProductMark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <div className="flex items-center gap-3">
      <LxMark className={size === 'lg' ? 'h-10' : 'h-7'} />
      <span className={`font-display font-semibold tracking-tight text-white ${size === 'lg' ? 'text-2xl' : 'text-lg'}`}>
        PDV
      </span>
    </div>
  )
}
