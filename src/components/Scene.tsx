// Fotos opcionais: coloque caixa.jpg, computador.jpg, loja.jpg, operador.jpg e/ou painel.jpg em src/photos/.
// Sem arquivo, a cena ilustrada em SVG é usada (nenhuma requisição, nenhuma imagem quebrada).
const PHOTOS = import.meta.glob('../photos/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const photoFor = (n: string) => Object.entries(PHOTOS).find(([k]) => k.split('/').pop()!.startsWith(n + '.'))?.[1]


export type SceneName = 'caixa' | 'computador' | 'loja' | 'operador' | 'painel'

const bg = (id: string) => (
  <>
    <defs>
      <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a1a55" /><stop offset="1" stopColor="#0b0912" /></linearGradient>
      <radialGradient id={`r${id}`} cx=".7" cy=".2" r=".7"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".5" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="400" height="300" fill={`url(#g${id})`} /><rect width="400" height="300" fill={`url(#r${id})`} />
  </>
)

function Art({ name }: { name: SceneName }) {
  const stroke = 'rgba(255,255,255,.12)'
  switch (name) {
    case 'caixa':
      return (<svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">{bg('a')}
        <rect x="40" y="215" width="320" height="14" rx="4" fill="#1a1726" stroke={stroke} />
        <rect x="150" y="150" width="130" height="68" rx="8" fill="#241f35" stroke={stroke} />
        <rect x="160" y="160" width="110" height="26" rx="4" fill="#0b0912" /><text x="215" y="178" textAnchor="middle" fill="#c4b5fd" fontSize="14" fontFamily="monospace">R$ 84,80</text>
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={162 + (i % 6) * 17} y={194 + Math.floor(i / 6) * 11} width="13" height="8" rx="2" fill="#332c4a" />)}
        <rect x="285" y="170" width="70" height="48" rx="6" fill="#1a1726" stroke={stroke} /><rect x="290" y="198" width="60" height="6" rx="2" fill="#8b5cf6" />
        <rect x="60" y="110" width="70" height="108" rx="8" fill="#12101c" stroke={stroke} /><rect x="68" y="120" width="54" height="40" rx="4" fill="#8b5cf6" opacity=".7" />
        <circle cx="95" cy="190" r="10" fill="#34d399" opacity=".8" />
        <path d="M200 60h50M200 76h30" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" opacity=".6" />
        <circle cx="330" cy="80" r="28" fill="none" stroke="#8b5cf6" strokeOpacity=".4" /><circle cx="330" cy="80" r="14" fill="#8b5cf6" opacity=".35" />
      </svg>)
    case 'computador':
      return (<svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">{bg('b')}
        <rect x="90" y="50" width="220" height="140" rx="10" fill="#15131e" stroke={stroke} strokeWidth="2" />
        <rect x="100" y="60" width="200" height="120" rx="4" fill="#0b0912" />
        <rect x="108" y="68" width="50" height="104" rx="3" fill="#1a1726" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="113" y={76 + i * 18} width="40" height="8" rx="2" fill={i === 1 ? '#8b5cf6' : '#332c4a'} />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={166 + (i % 2) * 64} y={68 + Math.floor(i / 2) * 36} width="58" height="30" rx="4" fill="#241f35" />)}
        <rect x="166" y="144" width="126" height="28" rx="4" fill="#8b5cf6" opacity=".6" />
        <rect x="190" y="190" width="20" height="40" fill="#1a1726" /><rect x="160" y="228" width="80" height="8" rx="4" fill="#241f35" />
        <rect x="120" y="248" width="160" height="12" rx="4" fill="#12101c" stroke={stroke} />
        <rect x="300" y="170" width="46" height="66" rx="6" fill="#1a1726" stroke={stroke} /><circle cx="323" cy="195" r="9" fill="#34d399" opacity=".7" />
      </svg>)
    case 'loja':
      return (<svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">{bg('c')}
        <rect x="50" y="110" width="300" height="140" fill="#15131e" stroke={stroke} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${50 + i * 37.5} 80h37.5l-6 30h-37.5z`} fill={i % 2 ? '#8b5cf6' : '#e9e5ff'} opacity={i % 2 ? 0.9 : 0.85} />)}
        <rect x="70" y="135" width="110" height="80" rx="6" fill="#241f35" /><rect x="80" y="145" width="90" height="8" rx="2" fill="#a78bfa" opacity=".6" /><rect x="80" y="160" width="60" height="6" rx="2" fill="#332c4a" />
        <rect x="205" y="140" width="55" height="110" rx="4" fill="#0b0912" stroke={stroke} /><circle cx="250" cy="196" r="3" fill="#fbbf24" />
        <rect x="280" y="140" width="50" height="40" rx="4" fill="#8b5cf6" opacity=".25" />
        <text x="125" y="195" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="sans-serif" fontWeight="700">ABERTO</text>
        <rect x="30" y="250" width="340" height="6" rx="3" fill="#1a1726" />
      </svg>)
    case 'operador':
      return (<svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">{bg('d')}
        <rect x="190" y="150" width="160" height="14" rx="4" fill="#1a1726" stroke={stroke} /><rect x="205" y="110" width="80" height="44" rx="6" fill="#241f35" stroke={stroke} /><rect x="212" y="117" width="66" height="22" rx="3" fill="#0b0912" /><rect x="216" y="123" width="30" height="4" rx="2" fill="#8b5cf6" />
        <circle cx="120" cy="90" r="26" fill="#d6b79a" /><path d="M94 86c2-22 50-26 52 0-10-10-40-12-52 0z" fill="#2b2118" />
        <path d="M70 250c0-60 20-120 50-120s50 60 50 120z" fill="#8b5cf6" /><path d="M105 135l15 30 15-30" fill="none" stroke="#e9e5ff" strokeWidth="3" />
        <path d="M160 170l40-12" stroke="#d6b79a" strokeWidth="12" strokeLinecap="round" />
        <rect x="300" y="100" width="40" height="52" rx="6" fill="#34d399" opacity=".7" /><path d="M308 120l8 8 14-16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <rect x="30" y="250" width="340" height="6" rx="3" fill="#1a1726" />
      </svg>)
    default:
      return (<svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">{bg('e')}
        <rect x="40" y="40" width="320" height="220" rx="12" fill="#0b0912" stroke={stroke} />
        <rect x="40" y="40" width="64" height="220" rx="12" fill="#12101c" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="52" y={60 + i * 24} width="40" height="8" rx="3" fill={i === 0 ? '#8b5cf6' : '#332c4a'} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={116 + i * 80} y="56" width="72" height="42" rx="6" fill="#1a1726" stroke={stroke} />)}
        {[40, 70, 52, 95, 80, 120, 100].map((h, i) => <rect key={i} x={120 + i * 24} y={236 - h * 0.9} width="14" height={h * 0.9} rx="3" fill="#8b5cf6" opacity={0.45 + i * 0.07} />)}
        <path d="M120 200 L160 170 L200 184 L250 140 L300 120 L340 100" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="290" y="118" width="60" height="60" rx="8" fill="#1a1726" /><circle cx="320" cy="148" r="18" fill="none" stroke="#fbbf24" strokeWidth="8" strokeDasharray="60 120" />
      </svg>)
  }
}

/**
 * Usa a fotografia src/photos/<name>.jpg se existir; senão, a cena ilustrada vetorial.
 */
export function Scene({ name, className = '' }: { name: SceneName; className?: string }) {
  const photo = photoFor(name)
  return (
    <div className={`relative overflow-hidden bg-ink-900 ${className}`}>
      {photo && <img src={photo} alt="" className="absolute inset-0 z-10 h-full w-full object-cover" />}
      <Art name={name} />
    </div>
  )
}
