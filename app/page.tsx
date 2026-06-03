import Link from 'next/link'
import Hero from '@/components/Hero'
import GalleryGrid from '@/components/GalleryGrid'
import FinancialHighlights from '@/components/FinancialHighlights'
import {
  getSiteSettings,
  getGalleryImages,
  getFinancialData,
  getMetafieldValue,
} from '@/lib/cosmic'

export default async function HomePage() {
  const [settings, images, financials] = await Promise.all([
    getSiteSettings(),
    getGalleryImages(),
    getFinancialData(),
  ])

  const mission = getMetafieldValue(settings?.metadata?.mission_statement)
  const latest = financials.length > 0 ? financials[0] : null
  const previewImages = images.slice(0, 6)

  return (
    <>
      <Hero settings={settings} />

      {mission && (
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-ocean-800 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">{mission}</p>
          </div>
        </section>
      )}

      {previewImages.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-ocean-800">Our Impact in Photos</h2>
                <p className="text-gray-500 mt-2">A glimpse of the lives we touch.</p>
              </div>
              <Link href="/gallery" className="hidden sm:inline text-brand-600 font-semibold hover:text-brand-700">
                View all →
              </Link>
            </div>
            <GalleryGrid images={previewImages} />
          </div>
        </section>
      )}

      {latest && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-ocean-800">Financial Transparency</h2>
              <p className="text-gray-500 mt-2">
                Latest Form 990 data{' '}
                {getMetafieldValue(latest.metadata?.fiscal_year) && `(${getMetafieldValue(latest.metadata?.fiscal_year)})`}
              </p>
            </div>
            <FinancialHighlights latest={latest} />
            <div className="text-center mt-10">
              <Link href="/financials" className="text-brand-600 font-semibold hover:text-brand-700">
                See full financial history →
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-ocean-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Support Our Cause</h2>
          <p className="text-ocean-100 mb-8">
            Donations to Heart of Ecuador are tax deductible. Reach out to learn how you can help.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}