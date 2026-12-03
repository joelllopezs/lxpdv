// Todos os dados abaixo são FICTÍCIOS e servem apenas para demonstração.
export type Category = 'Bebidas' | 'Padaria' | 'Doces' | 'Grãos'

export interface Product {
  id: number
  code: string
  name: string
  price: number
  stock: number
  min: number
  cat: Category
}

export const CATEGORIES: Category[] = ['Bebidas', 'Padaria', 'Doces', 'Grãos']

export const PRODUCTS: Product[] = [
  { id: 1, code: '7891000100103', name: 'Espresso Duplo', price: 9.9, stock: 120, min: 20, cat: 'Bebidas' },
  { id: 2, code: '7891000100110', name: 'Cappuccino Cremoso', price: 14.9, stock: 96, min: 20, cat: 'Bebidas' },
  { id: 3, code: '7891000100127', name: 'Suco de Laranja 300ml', price: 11.5, stock: 40, min: 10, cat: 'Bebidas' },
  { id: 4, code: '7891000100134', name: 'Água Mineral 500ml', price: 4.5, stock: 8, min: 12, cat: 'Bebidas' },
  { id: 5, code: '7891000100141', name: 'Pão de Queijo (6 un)', price: 12.0, stock: 54, min: 10, cat: 'Padaria' },
  { id: 6, code: '7891000100158', name: 'Croissant de Manteiga', price: 13.5, stock: 30, min: 8, cat: 'Padaria' },
  { id: 7, code: '7891000100165', name: 'Sanduíche Natural', price: 18.9, stock: 22, min: 6, cat: 'Padaria' },
  { id: 8, code: '7891000100172', name: 'Bolo de Cenoura (fatia)', price: 10.9, stock: 36, min: 8, cat: 'Doces' },
  { id: 9, code: '7891000100189', name: 'Brownie Belga', price: 12.9, stock: 5, min: 8, cat: 'Doces' },
  { id: 10, code: '7891000100196', name: 'Cookie de Chocolate', price: 8.5, stock: 64, min: 10, cat: 'Doces' },
  { id: 11, code: '7891000100202', name: 'Café Gourmet 500g', price: 37.45, stock: 65, min: 10, cat: 'Grãos' },
  { id: 12, code: '7891000100219', name: 'Café Especial 250g', price: 29.9, stock: 28, min: 6, cat: 'Grãos' },
]

export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const USERS = [
  { id: 'admin', name: 'Administrador', desc: 'Acesso total ao sistema', color: 'from-violet-500 to-fuchsia-500' },
  { id: 'gerente', name: 'Gerente', desc: 'Gestão da operação e relatórios', color: 'from-sky-500 to-cyan-400' },
  { id: 'operador', name: 'Operador de caixa', desc: 'Foco na frente de caixa', color: 'from-emerald-500 to-teal-400' },
] as const

export const PERMISSIONS = [
  'Frente de caixa',
  'Cancelar vendas',
  'Dar descontos',
  'Controle de estoque',
  'Relatórios financeiros',
  'Cadastro de produtos',
  'Gerenciar usuários',
] as const
