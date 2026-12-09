// Revenue-model constants and helpers for ReStack (prototype / demo pricing)

export const PRICING = {
  commissionRate: 0.04, // Secure Pay platform fee (proposed range 3-5%)
  commissionRange: '3–5%',
  featuredPrice: 99,
  featuredDays: 7,
  sellerProMonthly: 499,
  verifiedPrice: 299,
  logisticsCommission: 0.1, // ReStack's cut of the transport fare
  builderMonthly: 1999,
}

export const formatINR = (n) =>
  '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN')

// Compact form: ₹18.6L, ₹1.2Cr
export const formatINRCompact = (n) => {
  const v = Number(n) || 0
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`
  return formatINR(v)
}

// Deterministic pseudo-random number in [0, 1) from any id + salt.
// Used for demo analytics so numbers stay stable between reloads.
export const seeded = (id, salt = 0) => {
  const s = `${id}:${salt}`
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 10000) / 10000
}

export const calcSecurePay = ({ price, qty, transportFare = 0 }) => {
  const materialCost = (Number(price) || 0) * (Number(qty) || 0)
  const fee = Math.round(materialCost * PRICING.commissionRate)
  const total = materialCost + fee + transportFare
  return { materialCost, fee, transportFare, total }
}

export const isFuture = (iso) => !!iso && new Date(iso).getTime() > Date.now()
