import { estimateKg, estimateCo2Kg } from './materialWeights'

// Pilot-projection baseline shown on the home page. Edit these to change the demo story.
export const PILOT_BASELINE = { tonnes: 2340, co2Tonnes: 410, savedINR: 1860000 }

// If a listing has no market price, assume buyers save this share vs. market
const DEFAULT_DISCOUNT = 0.23

export const computeLiveImpact = (listings = []) => {
  let kg = 0
  let co2Kg = 0
  let saved = 0
  listings.forEach((l) => {
    const qty = l.originalQuantity ?? l.quantity ?? 0
    kg += estimateKg(l, qty)
    co2Kg += estimateCo2Kg(l, qty)
    const market = l.marketPrice && l.marketPrice > l.price ? l.marketPrice : l.price / (1 - DEFAULT_DISCOUNT)
    saved += (market - l.price) * qty
  })
  return { tonnes: kg / 1000, co2Tonnes: co2Kg / 1000, savedINR: saved }
}

export const computeImpact = (listings) => {
  const live = computeLiveImpact(listings)
  return {
    tonnes: PILOT_BASELINE.tonnes + live.tonnes,
    co2Tonnes: PILOT_BASELINE.co2Tonnes + live.co2Tonnes,
    savedINR: PILOT_BASELINE.savedINR + live.savedINR,
  }
}
