import FinancialTable from '@/components/FinancialTable'
import FinancialHighlights from '@/components/FinancialHighlights'
import { getFinancialData, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Financials | Heart of Ecuador',
}

export default async function FinancialsPage() {
  const data = await getFinancialData()
  const latest = data.length > 0 ? data[0] : null
  const source = latest ? getMetafieldValue(latest.metadata?.source) : ''

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-ocean-800">Financial Transparency</h1>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            As a 501(c)(3) nonprofit, we share our finances openly. Below is data extracted
            from our Form 990 tax filings.
          </p>
        </div>

        {latest && (
          <div className="mb-14">
            <h2 className="text-xl font-semibold text-ocean-800 mb-6 text-center">
              Most Recent Year
              {getMetafieldValue(latest.metadata?.fiscal_year) && ` — ${getMetafieldValue(latest.metadata?.fiscal_year)}`}
            </h2>
            <FinancialHighlights latest={latest} />
          </div>
        )}

        <h2 className="text-xl font-semibold text-ocean-800 mb-6">History by Year</h2>
        <FinancialTable data={data} />

        {source && (
          <p className="text-xs text-gray-400 mt-6 text-center">Source: {source}</p>
        )}
      </div>
    </div>
  )
}