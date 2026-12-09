import { useContext, useMemo } from 'react'
import { AppContext } from '../context/AppContext'
import { computeImpact } from '../utils/impact'
import { formatINRCompact } from '../utils/monetization'
import useCountUp from '../hooks/useCountUp'
import DemoTag from './DemoTag'

function Stat({ icon, target, format, label }) {
  const [value, ref] = useCountUp(target)
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl" aria-hidden="true">{icon}</div>
      <p className="mt-1 text-3xl font-bold text-white md:text-4xl">{format(value)}</p>
      <p className="mt-1 text-sm text-green-100">{label}</p>
    </div>
  )
}

export default function ImpactStrip() {
  const { listings } = useContext(AppContext)
  const impact = useMemo(() => computeImpact(listings), [listings])

  return (
    <section className="bg-gradient-to-r from-green-700 to-green-600 py-10" aria-label="Environmental impact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2 text-center">
          <h2 className="text-lg font-semibold text-white">Our impact</h2>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold text-white">SDG 12 · Responsible Consumption</span>
          <DemoTag className="!border-white/40 !bg-white/10 !text-white">Pilot projections</DemoTag>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          <Stat icon="♻️" target={impact.tonnes} format={(v) => `${Math.round(v).toLocaleString('en-IN')} t`} label="of material diverted from landfill" />
          <Stat icon="🌍" target={impact.co2Tonnes} format={(v) => `${Math.round(v).toLocaleString('en-IN')} t`} label="CO₂ emissions avoided" />
          <Stat icon="💰" target={impact.savedINR} format={(v) => formatINRCompact(v)} label="saved by buyers" />
        </div>
        <p className="mt-6 text-center text-xs text-green-100/80">
          Pilot-projection baseline plus estimates from current listings. CO₂ uses indicative emission factors per material.
        </p>
      </div>
    </section>
  )
}
