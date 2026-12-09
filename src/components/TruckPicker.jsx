import { TRUCKS, estimateFare, roadDistanceKm, recommendTruck } from '../utils/transport'
import { formatINR } from '../utils/monetization'
import DemoTag from './DemoTag'

export default function TruckPicker({ enabled, onToggle, truckId, onSelect, distanceKm, distanceAssumed, loadKg }) {
  const recommended = recommendTruck(loadKg)
  const selected = TRUCKS.find((t) => t.id === truckId) || recommended
  const tooSmall = enabled && loadKg > selected.capacityKg

  return (
    <div className="rounded-xl border p-4">
      <label className="flex cursor-pointer items-center gap-2 font-semibold text-gray-900">
        <input type="checkbox" checked={enabled} onChange={(e) => onToggle(e.target.checked)} className="h-4 w-4 accent-orange-500" />
        🚚 Book transport
        <DemoTag>Demo rates</DemoTag>
      </label>
      <p className="mt-1 text-xs text-gray-500">
        ≈ {roadDistanceKm(distanceKm).toFixed(0)} km by road{distanceAssumed ? ' (assumed — enable location for an exact fare)' : ''} · estimated load {Math.round(loadKg).toLocaleString('en-IN')} kg
      </p>

      <div className={`mt-3 grid grid-cols-3 gap-2 ${enabled ? '' : 'opacity-50'}`}>
        {TRUCKS.map((t) => (
          <button
            key={t.id}
            type="button"
            disabled={!enabled}
            onClick={() => onSelect(t.id)}
            className={`rounded-lg border p-2 text-center text-sm ${selected.id === t.id && enabled ? 'border-primary bg-orange-50' : 'border-gray-200 hover:bg-gray-50'}`}
          >
            <div className="text-xl">{t.emoji}</div>
            <div className="font-semibold text-gray-900">{t.name}</div>
            <div className="text-xs text-gray-500">up to {t.capacityKg >= 1000 ? `${t.capacityKg / 1000} t` : `${t.capacityKg} kg`}</div>
            <div className="mt-1 font-bold text-primary">{formatINR(estimateFare(t, distanceKm))}</div>
            {t.id === recommended.id && <div className="text-[10px] font-semibold text-green-700">Recommended</div>}
          </button>
        ))}
      </div>
      {tooSmall && (
        <p className="mt-2 text-xs text-red-600">
          This load is heavier than a {selected.name} can carry — consider the {recommended.name}.
        </p>
      )}
    </div>
  )
}
