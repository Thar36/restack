const STEPS = [
  { icon: '📝', title: 'List', desc: 'Sellers post surplus or reusable material with photos, grade and price in minutes.' },
  { icon: '🤝', title: 'Get matched', desc: 'Buyers nearby see it first, and requirement alerts match listings to builders who need them.' },
  { icon: '🔒', title: 'Secure Pay', desc: 'Pay through escrow. Funds are released to the seller only after you confirm delivery.' },
  { icon: '🚚', title: 'Transport', desc: 'Book a Tata Ace, 407 or 10-wheeler at checkout and track the delivery to your site.' },
]

export default function HowItWorks() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-gray-900">How It Works</h2>
          <p className="text-lg text-gray-600">From surplus to site in four steps</p>
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl shadow">
                <span aria-hidden="true">{s.icon}</span>
              </div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">Step {i + 1}</p>
              <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
