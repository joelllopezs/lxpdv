import { Eye, Gauge, LayoutDashboard, LineChart, ListChecks, MousePointerClick, ShieldAlert } from 'lucide-react'
import { Reveal, SectionTitle, Spotlight } from '../components/Reveal'

const ITEMS = [
  { icon: MousePointerClick, t: 'Interface intuitiva', d: 'Telas limpas que qualquer operador aprende em minutos.' },
  { icon: Gauge, t: 'Agilidade no atendimento', d: 'Busca rápida, leitor de código e finalização em poucos toques.' },
  { icon: LayoutDashboard, t: 'Controle centralizado', d: 'Vendas, estoque, caixa e usuários em um único painel.' },
  { icon: ShieldAlert, t: 'Redução de erros operacionais', d: 'Saldos automáticos, alertas e permissões por perfil.' },
  { icon: ListChecks, t: 'Gestão simplificada', d: 'Cadastros, relatórios e conferências sem planilhas paralelas.' },
  { icon: Eye, t: 'Informações organizadas', d: 'Histórico e filtros para encontrar qualquer transação.' },
  { icon: LineChart, t: 'Mais eficiência para o negócio', d: 'Decisões baseadas em dados de faturamento e desempenho.' },
]

export function Benefits() {
  return (
    <section id="diferenciais" className="section">
      <SectionTitle eyebrow="Diferenciais" title={<>Feito para <span className="text-gradient-brand">vender mais</span> e errar menos</>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: I, t, d }, i) => (
          <Reveal key={t} delay={i * 0.06} className={i === 6 ? 'sm:col-span-2 lg:col-span-1' : ''}>
            <Spotlight className="h-full">
              <div className="p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/10 text-violet-200 ring-1 ring-violet-400/20 transition group-hover:scale-110"><I size={22} /></span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{d}</p>
              </div>
            </Spotlight>
          </Reveal>
        ))}
        <Reveal delay={0.45} className="sm:col-span-2 lg:col-span-1">
          <div className="flex h-full min-h-[190px] flex-col justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-6 shadow-[0_20px_60px_-15px_rgba(139,92,246,.7)]">
            <p className="font-display text-2xl font-semibold leading-tight text-white">Tudo isso em uma só plataforma.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
