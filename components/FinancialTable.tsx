import type { FinancialData } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FinancialTableProps {
  data: FinancialData[]
}

function formatCurrency(value: number | undefined): string {
  if (value === undefined || value === null) return '$0'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function FinancialTable({ data }: FinancialTableProps) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        No financial data available yet.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-ocean-800 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Year</th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider">Revenue</th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider">Expenses</th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider">Net Income</th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider">Total Assets</th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider">Liabilities</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {data.map((row) => {
            const m = row.metadata
            const year = getMetafieldValue(m?.fiscal_year)
            return (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{year}</td>
                <td className="px-6 py-4 text-sm text-right text-gray-700">{formatCurrency(m?.revenue)}</td>
                <td className="px-6 py-4 text-sm text-right text-gray-700">{formatCurrency(m?.expenses)}</td>
                <td className="px-6 py-4 text-sm text-right font-medium text-green-700">{formatCurrency(m?.net_income)}</td>
                <td className="px-6 py-4 text-sm text-right text-gray-700">{formatCurrency(m?.total_assets)}</td>
                <td className="px-6 py-4 text-sm text-right text-gray-700">{formatCurrency(m?.total_liabilities)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}