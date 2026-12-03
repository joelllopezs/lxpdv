import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, Boxes, CreditCard, Receipt, ScanLine, UserCog } from 'lucide-react'
import { SectionTitle } from '../components/Reveal'
import { PosDemo } from '../demos/PosDemo'
import { PaymentDemo } from '../demos/PaymentDemo'
import { StockDemo } from '../demos/StockDemo'
import { SalesDemo } from '../demos/SalesDemo'
import { DashboardDemo } from '../demos/DashboardDemo'
import { UsersDemo } from '../demos/UsersDemo'

const FEATURES = [
  { id: 'caixa', icon: ScanLine, title: 'Frente de caixa', tag: 'Interativo: adicione produtos, leia um código, finalize',
    points: ['Busca de produtos por nome ou código', 'Leitura de código de barras', 'Carrinho com quantidades e valores', 'Desconto e finalização da venda'], demo: <PosDemo /> },
  { id: 'pagamento', icon: CreditCard, title: 'Formas de pagamento', tag: 'Interativo: teste cada forma de pagamento',
    points: ['Dinheiro com cálculo de troco', 'PIX com QR Code', 'Cartão de crédito e débito', 'Pagamento dividido'], demo: <PaymentDemo /> },
  { id: 'estoque', icon: Boxes, title: 'Controle de estoque', tag: 'Interativo: registre entradas e saídas',
    points: ['Entrada e saída de mercadorias', 'Saldo atualizado automaticamente', 'Alertas de estoque baixo', 'Histórico de movimentações'], demo: <StockDemo /> },
  { id: 'vendas', icon: Receipt, title: 'Gestão de vendas', tag: 'Interativo: consulte e cancele transações',
    points: ['Histórico completo de vendas', 'Consulta de transações', 'Cancelamentos controlados', 'Relatórios financeiros'], demo: <SalesDemo /> },
  { id: 'dashboard', icon: BarChart3, title: 'Dashboard administrativo', tag: 'Interativo: troque o período',
    points: ['Faturamento e quantidade de vendas', 'Ticket médio', 'Produtos mais vendidos', 'Gráficos de desempenho'], demo: <DashboardDemo /> },
  { id: 'usuarios', icon: UserCog, title: 'Controle de usuários', tag: 'Interativo: edite permissões',
    points: ['Níveis de acesso por perfil', 'Administrador e operadores', 'Permissões por funcionalidade', 'Mais segurança na operação'], demo: <UsersDemo /> },
]

export function Features() {
  const [a, setA] = useState(0)
  const f = FEATURES[a]
  return (
    <section id="recursos" className="section">
      <SectionTitle eyebrow="Demonstração dos recursos" title={<>Veja cada recurso <span className="text-gradient-brand">funcionando</span></>}
        subtitle="Escolha uma funcionalidade e interaja com a demonstração simulada. Nada é gravado — todos os dados são fictícios." />
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:flex-wrap lg:justify-center">
        {FEATURES.map((x, i) => (
          <button key={x.id} onClick={() => setA(i)} className={`relative flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${a === i ? 'border-violet-400/50 text-white' : 'border-white/10 text-zinc-400 hover:text-white'}`}>
            {a === i && <motion.span layoutId="ftab" className="absolute inset-0 rounded-xl bg-violet-500/20" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
            <x.icon size={16} className={`relative ${a === i ? 'text-violet-300' : ''}`} /><span className="relative whitespace-nowrap">{x.title}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <AnimatePresence mode="wait">
          <motion.aside key={f.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="lg:sticky lg:top-24 lg:self-start">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/15 text-violet-300"><f.icon size={24} /></span>
            <h3 className="mt-4 font-display text-3xl font-semibold text-white">{f.title}</h3>
            <ul className="mt-5 space-y-3">
              {f.points.map((p, i) => (
                <motion.li key={p} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 shadow-[0_0_8px_#8b5cf6]" />{p}</motion.li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-violet-400/20 bg-violet-500/10 p-3 text-xs text-violet-200">{f.tag}</p>
          </motion.aside>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div key={f.id} initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="min-w-0">
            {f.demo}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
