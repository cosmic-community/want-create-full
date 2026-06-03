import { getSiteSettings, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Contact | Heart of Ecuador',
}

export default async function ContactPage() {
  const settings = await getSiteSettings()
  const m = settings?.metadata

  const orgName = getMetafieldValue(m?.organization_name) || 'Heart of Ecuador'
  const email = getMetafieldValue(m?.email) || 'mail@heartofecuador.eu.cc'
  const phone = getMetafieldValue(m?.phone) || '+18653616389'
  const address = getMetafieldValue(m?.address)
  const city = getMetafieldValue(m?.city) || 'Knoxville, Tennessee, 37912'
  const ein = getMetafieldValue(m?.ein) || '82-5145933'
  const taxStatus = getMetafieldValue(m?.tax_status) || '501(c)(3)'
  const taxExemptSince = getMetafieldValue(m?.tax_exempt_since)

  const contactCards = [
    { label: 'Email', value: email, href: `mailto:${email}`, icon: '✉️' },
    { label: 'Phone', value: phone, href: `tel:${phone}`, icon: '📞' },
    { label: 'Location', value: city, href: null, icon: '📍' },
  ]

  return (
    <div className="py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-ocean-800">Contact Us</h1>
          <p className="text-gray-500 mt-3">
            We'd love to hear from you. Reach out using any of the options below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
          {contactCards.map((card) => (
            <div
              key={card.label}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 text-center"
            >
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{card.label}</h3>
              {card.href ? (
                <a href={card.href} className="block mt-2 text-ocean-700 font-medium hover:text-brand-600 break-words">
                  {card.value}
                </a>
              ) : (
                <p className="mt-2 text-ocean-700 font-medium">{card.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="bg-ocean-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl font-bold text-ocean-800 mb-6">Organization Details</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
            <div>
              <dt className="text-gray-500">Organization</dt>
              <dd className="font-semibold text-gray-900">{orgName}</dd>
            </div>
            {address && (
              <div>
                <dt className="text-gray-500">Address</dt>
                <dd className="font-semibold text-gray-900">{address}</dd>
              </div>
            )}
            <div>
              <dt className="text-gray-500">Location</dt>
              <dd className="font-semibold text-gray-900">{city}</dd>
            </div>
            <div>
              <dt className="text-gray-500">EIN</dt>
              <dd className="font-semibold text-gray-900">{ein}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Tax Status</dt>
              <dd className="font-semibold text-gray-900">{taxStatus} — Donations tax deductible</dd>
            </div>
            {taxExemptSince && (
              <div>
                <dt className="text-gray-500">Tax-exempt Since</dt>
                <dd className="font-semibold text-gray-900">{taxExemptSince}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  )
}