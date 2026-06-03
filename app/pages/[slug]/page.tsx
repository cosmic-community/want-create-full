// app/pages/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getPage, getMetafieldValue } from '@/lib/cosmic'

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) {
    notFound()
  }

  const m = page.metadata
  const pageTitle = getMetafieldValue(m?.page_title) || page.title
  const subtitle = getMetafieldValue(m?.subtitle)
  const content = getMetafieldValue(m?.content)
  const heroImage = m?.hero_image

  return (
    <div>
      {heroImage?.imgix_url ? (
        <section className="relative">
          <img
            src={`${heroImage.imgix_url}?w=2400&h=900&fit=crop&auto=format,compress`}
            alt={pageTitle}
            width={1200}
            height={450}
            className="w-full h-72 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-ocean-900/60 flex items-center justify-center">
            <div className="text-center px-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white">{pageTitle}</h1>
              {subtitle && <p className="mt-3 text-ocean-100 text-lg">{subtitle}</p>}
            </div>
          </div>
        </section>
      ) : (
        <div className="bg-ocean-800 py-20 text-center">
          <h1 className="text-4xl font-extrabold text-white">{pageTitle}</h1>
          {subtitle && <p className="mt-3 text-ocean-100 text-lg">{subtitle}</p>}
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {content ? (
          <div
            className="prose prose-lg max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-gray-500">No content available for this page.</p>
        )}
      </div>
    </div>
  )
}