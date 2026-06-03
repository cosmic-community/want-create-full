import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeroProps {
  settings: SiteSettings | null
}

export default function Hero({ settings }: HeroProps) {
  const m = settings?.metadata
  const orgName = getMetafieldValue(m?.organization_name) || 'Heart of Ecuador'
  const tagline = getMetafieldValue(m?.tagline) || 'International Relief that Changes Lives'
  const heroImage = m?.hero_image

  const bg = heroImage?.imgix_url
    ? `${heroImage.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`
    : 'https://imgix.cosmicjs.com/9a9ebb90-5f37-11f1-9be4-7363224ab631-autopilot-photo-1488521787991-ed7bbaae773c-1780482784702.jpeg?w=2400&h=1200&fit=crop&auto=format,compress'

  return (
    <section className="relative overflow-hidden">
      <img
        src={bg}
        alt={orgName}
        className="absolute inset-0 w-full h-full object-cover"
        width={1200}
        height={600}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ocean-900/85 to-ocean-800/60" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-40">
        <div className="max-w-2xl">
          <span className="inline-block bg-brand-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-5">
            501(c)(3) Nonprofit
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            {orgName}
          </h1>
          <p className="mt-5 text-lg md:text-xl text-ocean-100">{tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/gallery"
              className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              View Our Work
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg border border-white/30 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}