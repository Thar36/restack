import { useMemo } from 'react'
import { seeded, formatINR } from '../utils/monetization'
import { estimateCo2Kg } from '../utils/materialWeights'
import DemoTag from './DemoTag'

const DAYS = 14

const fmtKg = (kg) => (kg >= 1000 ? `${(kg / 1000).toFixed(1)} t` : `${Math.round(kg)} kg`)

// Views and enquiries are simulated (we don't track them yet); earnings and CO2 come from units actually sold.
function buildStats(listings) {
  return listings.map((l) => {
    const sold = Math.max(0, (l.originalQuantity ?? l.quantity ?? 0) - (l.quantity ?? 0))
    const views = Math.round(40 + seeded(l.id, 1) * 360)
    const enquiries = Math.max(1, Math.round(views * (0.04 + seeded(l.id, 2) * 0.08)))
    return {
      listing: l,
      views,
      enquiries,
      earnings: sold * l.price,
      co2Kg: estimateCo2Kg(l, sold),
      potentialEarnings: (l.quantity ?? 0) * l.price,
      potentialCo2Kg: estimateCo2Kg(l, l.quantity),
    }
  })
}

function Tile({ label, value, sub }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-gray-500">{sub}</p>}
    </div>
  )
}

function ProLock({ locked, onUpgrade, children }) {
  if (!locked) return children
  return (
    <div className="relative">
      <div className="pointer-events-none select-none blur-sm" aria-hidden="true">{children}</div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="max-w-xs rounded-xl bg-white p-5 text-center shadow-lg ring-1 ring-black/5">
          <p className="text-2xl">🔒</p>
          <p className="mt-1 font-bold text-gray-900">Seller Pro feature</p>
          <p className="mt-1 text-sm text-gray-600">Unlock trends and per-listing analytics.</p>
          <button onClick={onUpgrade} className="mt-3 w-full rounded-lg bg-primary py-2 font-semibold text-white hover:bg-orange-600">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </div>
  )
}

export default function SellerAnalytics({ listings, isPro, onUpgrade }) {
  const stats = useMemo(() => buildStats(listings), [listings])

  const totals = stats.reduce(
    (t, s) => ({
      views: t.views + s.views,
      enquiries: t.enquiries + s.enquiries,
      earnings: t.earnings + s.earnings,
      co2Kg: t.co2Kg + s.co2Kg,
      potentialEarnings: t.potentialEarnings + s.potentialEarnings,
      potentialCo2Kg: t.potentialCo2Kg + s.potentialCo2Kg,
    }),
    { views: 0, enquiries: 0, earnings: 0, co2Kg: 0, potentialEarnings: 0, potentialCo2Kg: 0 },
  )

  // Daily views for the trend chart: split each listing's views across the last 14 days
  const daily = useMemo(() => {
    const out = Array.from({ length: DAYS }, () => 0)
    stats.forEach((s) => {
      const weights = out.map((_, d) => 0.5 + seeded(s.listing.id, 10 + d) + d / DAYS)
      const sum = weights.reduce((a, b) => a + b, 0)
      weights.forEach((w, d) => { out[d] += (s.views * w) / sum })
    })
    return out.map((v) => Math.round(v))
  }, [stats])
  const maxDaily = Math.max(1, ...daily)
  const maxViews = Math.max(1, ...stats.map((s) => s.views))
  const dayLabel = (i) => {
    const d = new Date(Date.now() - (DAYS - 1 - i) * 86400000)
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  }

  if (listings.length === 0) {
    return <p className="py-12 text-center text-gray-600">Post a listing to start seeing analytics.</p>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold text-gray-900">Seller analytics</h3>
        <DemoTag>Views &amp; enquiries are demo data</DemoTag>
        {isPro && <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-primary">PRO</span>}
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile label="Views" value={totals.views.toLocaleString('en-IN')} sub="across all listings" />
        <Tile label="Enquiries" value={totals.enquiries.toLocaleString('en-IN')} sub={`${((totals.enquiries / Math.max(1, totals.views)) * 100).toFixed(1)}% of views`} />
        <Tile label="Earnings" value={formatINR(totals.earnings)} sub={`${formatINR(totals.potentialEarnings)} if remaining stock sells`} />
        <Tile label="CO₂ saved" value={fmtKg(totals.co2Kg)} sub={`${fmtKg(totals.potentialCo2Kg)} if remaining stock sells`} />
      </div>

      <ProLock locked={!isPro} onUpgrade={onUpgrade}>
        <div className="space-y-6">
          <div className="rounded-xl border bg-white p-4">
            <p className="mb-3 text-sm font-semibold text-gray-900">Views, last {DAYS} days</p>
            <div className="flex h-32 items-end gap-1" role="img" aria-label={`Daily views over the last ${DAYS} days, peaking at ${maxDaily}`}>
              {daily.map((v, i) => (
                <div key={i} className="group relative flex-1">
                  <div
                    className="w-full rounded-t bg-primary/80 group-hover:bg-primary"
                    style={{ height: `${Math.max(4, (v / maxDaily) * 100)}%`, minHeight: 4 }}
                    title={`${dayLabel(i)}: ${v} views`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-gray-400">
              <span>{dayLabel(0)}</span>
              <span>{dayLabel(DAYS - 1)}</span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-2">Listing</th>
                  <th className="px-4 py-2">Views</th>
                  <th className="px-4 py-2 text-right">Enquiries</th>
                  <th className="px-4 py-2 text-right">Earnings</th>
                  <th className="px-4 py-2 text-right">CO₂ saved</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {stats.map((s) => (
                  <tr key={s.listing.id}>
                    <td className="max-w-[180px] truncate px-4 py-2 font-medium text-gray-900">{s.listing.title}</td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 rounded-full bg-gray-100">
                          <div className="h-2 rounded-full bg-primary" style={{ width: `${(s.views / maxViews) * 100}%` }} />
                        </div>
                        <span className="tabular-nums text-gray-700">{s.views}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-right tabular-nums">{s.enquiries}</td>
                    <td className="px-4 py-2 text-right tabular-nums">{formatINR(s.earnings)}</td>
                    <td className="px-4 py-2 text-right tabular-nums">{fmtKg(s.co2Kg)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ProLock>
    </div>
  )
}
