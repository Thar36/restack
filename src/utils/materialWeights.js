// Rough weight and embodied-carbon estimates used for the impact counter,
// transport recommendations and seller analytics. All values are indicative
// estimates for a prototype, not measured data.

// kg per unit, by unit name
const UNIT_KG = { bags: 50, tons: 1000, kg: 1, sqft: 1.6, metres: 5, pieces: 5 }

// kg per piece, for materials sold by the piece
const PIECE_KG = [
  ['brick', 3],
  ['plank', 40],
  ['wood', 40],
  ['pipe', 4],
  ['roof', 8],
  ['glass', 25],
]

// kg CO2e avoided per kg of material reused instead of produced new (indicative)
const CO2_PER_KG = [
  ['cement', 0.9],
  ['steel', 1.9],
  ['tmt', 1.9],
  ['roof', 2.0],
  ['brick', 0.22],
  ['tile', 0.7],
  ['glass', 0.85],
  ['pvc', 2.4],
  ['pipe', 2.4],
  ['wood', 0.45],
  ['plank', 0.45],
  ['sand', 0.005],
  ['granite', 0.005],
  ['chip', 0.005],
]

const hay = (l) => `${l.materialType || ''} ${l.title || ''}`.toLowerCase()

export const kgPerUnit = (listing) => {
  const unit = (listing.unit || '').toLowerCase()
  if (unit === 'pieces') {
    const h = hay(listing)
    const hit = PIECE_KG.find(([k]) => h.includes(k))
    return hit ? hit[1] : UNIT_KG.pieces
  }
  return UNIT_KG[unit] ?? 1
}

export const estimateKg = (listing, qty = listing.quantity) =>
  (Number(qty) || 0) * kgPerUnit(listing)

export const co2Factor = (listing) => {
  const h = hay(listing)
  const hit = CO2_PER_KG.find(([k]) => h.includes(k))
  return hit ? hit[1] : 0.3
}

export const estimateCo2Kg = (listing, qty = listing.quantity) =>
  estimateKg(listing, qty) * co2Factor(listing)
