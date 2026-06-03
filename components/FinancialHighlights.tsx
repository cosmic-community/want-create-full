import type { FinancialData } from '@/types'

interface FinancialHighlightsProps {
  latest: FinancialData | null
}

function formatCurrency(value: number | undefined): string {
  if (value === undefined || value === null) return '$0'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function FinancialHighlights({ latest }: FinancialHighlightsProps) {
  if (!latest) return null

  const m = latest.metadata
  const stats = [
    { label: 'Revenue', value: formatCurrency(m?.revenue), color: 'text-ocean-700' },
    { label: 'Expenses', value: formatCurrency(m?.expenses), color: 'text-brand-600' },
    { label: 'Net Income', value: formatCurrency(m?.net_income), color: 'text-green-600' },
    { label: 'Total Assets', value: formatCurrency(m?.total_assets), color: 'text-ocean-700' },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 text-center"
        >
          <p className={`text-3xl font-extrabold ${stat.color}`}>{stat.value}</p>
          <p className="text-sm text-gray-500 mt-2">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}