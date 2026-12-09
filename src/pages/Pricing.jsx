import { Link } from 'react-router-dom'
import { PRICING, formatINR } from '../utils/monetization'
import DemoTag from '../components/DemoTag'

const TIERS = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    blurb: 'For individuals clearing leftover material.',
    features: ['Up to 3 active listings', 'Browse, save and make offers', 'Pay only 3–5% when a Secure Pay deal closes', 'Basic listing stats'],
    cta: { label: 'Start free', to: '/post' },
  },
  {
    name: 'Seller Pro',
    price: formatINR(PRICING.sellerProMonthly),
    period: 'per month',
    blurb: 'For dealers and contractors who sell regularly.',
    features: ['Unlimited listings', 'Full analytics dashboard', 'Priority support', 'Lower Secure Pay fee on closed deals', 'Everything in Free'],
    cta: { label: 'Get Seller Pro', to: '/profile?upgrade=pro' },
    highlight: true,
  },
  {
    name: 'Builder / Contractor',
    price: formatINR(PRICING.builderMonthly),
    period: 'per month',
    blurb: 'B2B bulk sourcing for firms and site teams.',
    features: ['Bulk sourcing across multiple sellers', 'Requirement alerts when matching stock is listed', 'Consolidated transport bookings', 'Dedicated account manager'],
    cta: { label: 'Talk to us', to: '/contact' },
  },
]

const STREAMS = [
  { stream: 'Commission', what: 'Fee on deals closed through ReStack Secure Pay (escrow-protected)', price: `${PRICING.commissionRange} of material value`, who: 'Buyer' },
  { stream: 'Featured listing', what: 'Pin a listing to the top of results with an orange “Featured” badge', price: `${formatINR(PRICING.featuredPrice)} for ${PRICING.featuredDays} days`, who: 'Seller' },
  { stream: 'Seller Pro', what: 'Unlimited listings, analytics and priority support', price: `${formatINR(PRICING.sellerProMonthly)} / month`, who: 'Seller' },
  { stream: 'ReStack Verified', what: 'Paid on-site quality inspection that earns a green Verified badge', price: `${formatINR(PRICING.verifiedPrice)} per listing`, who: 'Seller' },
  { stream: 'Logistics', what: 'Commission from partnered transport (tempo / truck) bookings', price: `${PRICING.logisticsCommission * 100}% of the fare`, who: 'Transporter' },
  { stream: 'Builder / Contractor plan', what: 'B2B bulk sourcing plus requirement alerts', price: `${formatINR(PRICING.builderMonthly)} / month`, who: 'Builder' },
]

export default function Pricing() {
  return (
    <div className="pb-8">
      <section className="bg-gradient-to-br from-orange-50 to-white py-14 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Simple pricing, <span className="text-primary">aligned with your success</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Browsing and listing are free. ReStack earns when deals close, listings get more visibility, or logistics are booked.
          </p>
          <div className="mt-4"><DemoTag>Prototype pricing</DemoTag></div>
        </div>
      </section>

      <section className="mx-auto -mt-2 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((t) => (
            <div key={t.name} className={`relative flex flex-col rounded-2xl border bg-white p-6 ${t.highlight ? 'border-primary shadow-lg ring-2 ring-primary' : 'shadow-sm'}`}>
              {t.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-bold text-white">Most popular</span>}
              <h2 className="text-lg font-semibold text-gray-900">{t.name}</h2>
              <p className="mt-2"><span className="text-4xl font-bold text-gray-900">{t.price}</span> <span className="text-sm text-gray-500">{t.period}</span></p>
              <p className="mt-2 text-sm text-gray-600">{t.blurb}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-gray-700">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2"><span className="text-green-600">✓</span>{f}</li>
                ))}
              </ul>
              <Link to={t.cta.to} className={`mt-6 block rounded-xl py-3 text-center font-semibold ${t.highlight ? 'bg-primary text-white hover:bg-orange-600' : 'border border-gray-300 text-gray-800 hover:bg-gray-50'}`}>
                {t.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-2 text-2xl font-bold text-gray-900">Add-ons &amp; revenue streams</h2>
        <p className="mb-6 text-gray-600">Six ways ReStack earns, each tied to value delivered.</p>
        <div className="overflow-x-auto rounded-2xl border bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr><th className="px-4 py-3">Stream</th><th className="px-4 py-3">What it is</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Paid by</th></tr>
            </thead>
            <tbody className="divide-y">
              {STREAMS.map((s) => (
                <tr key={s.stream}>
                  <td className="px-4 py-3 font-semibold text-gray-900">{s.stream}</td>
                  <td className="px-4 py-3 text-gray-600">{s.what}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-primary">{s.price}</td>
                  <td className="px-4 py-3 text-gray-600">{s.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900">See it in action</h2>
        <p className="mt-2 text-gray-600">Try Secure Pay checkout on any listing, or boost one from your profile.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link to="/listings" className="rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-orange-600">Browse listings</Link>
          <Link to="/profile" className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:bg-gray-50">Seller dashboard</Link>
        </div>
      </section>
    </div>
  )
}
