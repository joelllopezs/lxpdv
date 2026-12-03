export function Barcode({ code, className = '' }: { code: string; className?: string }) {
  let x = 0
  const bars: { x: number; w: number }[] = []
  code.split('').forEach((d, i) => {
    const n = Number(d)
    const w1 = 1 + (n % 3)
    const w2 = 1 + ((n + i) % 2)
    bars.push({ x, w: w1 })
    x += w1 + w2
  })
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className={className} aria-hidden>
      {bars.map((b, i) => <rect key={i} x={b.x} y={0} width={b.w} height={40} fill="currentColor" />)}
    </svg>
  )
}
