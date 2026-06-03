import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const m = settings?.metadata
  const orgName = getMetafieldValue(m?.organization_name) || 'Heart of Ecuador'
  const email = getMetafieldValue(m?.email)
  const phone = getMetafieldValue(m?.phone)
  const address = getMetafieldValue(m?.address)
  const city = getMetafieldValue(m?.city)
  const ein = getMetafieldValue(m?.ein)
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ocean-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
            <span>❤️</span> {orgName}
          </h3>
          <p className="text-ocean-100 text-sm leading-relaxed">
            A 501(c)(3) nonprofit dedicated to international relief. Donations are tax deductible.
          </p>
          {ein && <p className="text-ocean-200 text-xs mt-3">EIN: {ein}</p>}
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-ocean-100">
            {address && <li>{address}</li>}
            {city && <li>{city}</li>}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="hover:text-brand-300">{email}</a>
              </li>
            )}
            {phone && (
              <li>
                <a href={`tel:${phone}`} className="hover:text-brand-300">{phone}</a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Links</h4>
          <ul className="space-y-2 text-sm text-ocean-100">
            <li><Link href="/gallery" className="hover:text-brand-300">Gallery</Link></li>
            <li><Link href="/financials" className="hover:text-brand-300">Financials</Link></li>
            <li><Link href="/team" className="hover:text-brand-300">Team</Link></li>
            <li><Link href="/contact" className="hover:text-brand-300">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ocean-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-ocean-300">
          © {year} {orgName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}