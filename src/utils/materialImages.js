// Image fallbacks so cards never show a broken image.
// Order tried: listing's own photo -> /materials/<key>.jpg (drop your own photos in
// public/materials/) -> a generated illustration.

const KEYS = [
  ['cement', 'cement'],
  ['brick', 'brick'],
  ['steel', 'steel'],
  ['tmt', 'steel'],
  ['tile', 'tile'],
  ['wood', 'wood'],
  ['plank', 'wood'],
  ['pipe', 'pipe'],
  ['pvc', 'pipe'],
  ['roof', 'roof'],
  ['glass', 'glass'],
  ['sand', 'sand'],
  ['granite', 'sand'],
  ['chip', 'sand'],
]

export const materialKey = (listing) => {
  const h = `${listing?.materialType || ''} ${listing?.title || ''}`.toLowerCase()
  const hit = KEYS.find(([k]) => h.includes(k))
  return hit ? hit[1] : 'generic'
}

const THEME = {
  cement: ['#9ca3af', '#6b7280'],
  brick: ['#c2410c', '#9a3412'],
  steel: ['#475569', '#1e293b'],
  tile: ['#7dd3fc', '#38bdf8'],
  wood: ['#b45309', '#78350f'],
  pipe: ['#e5e7eb', '#9ca3af'],
  roof: ['#94a3b8', '#64748b'],
  glass: ['#bae6fd', '#7dd3fc'],
  sand: ['#d6b370', '#b8924a'],
  generic: ['#fdba74', '#f97316'],
}

const pattern = (key) => {
  switch (key) {
    case 'brick': {
      let s = ''
      for (let r = 0; r < 8; r++)
        for (let c = -1; c < 6; c++)
          s += `<rect x="${c * 80 + (r % 2 ? 40 : 0) + 4}" y="${r * 40 + 4}" width="72" height="32" rx="3" fill="#fff" fill-opacity=".18"/>`
      return s
    }
    case 'steel':
      return Array.from({ length: 9 }, (_, i) => `<rect x="20" y="${20 + i * 34}" width="360" height="14" rx="7" fill="#fff" fill-opacity=".25"/>`).join('')
    case 'tile': {
      let s = ''
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) s += `<rect x="${c * 80 + 6}" y="${r * 75 + 6}" width="68" height="63" fill="#fff" fill-opacity=".28"/>`
      return s
    }
    case 'wood':
      return Array.from({ length: 7 }, (_, i) => `<rect x="0" y="${i * 43 + 3}" width="400" height="37" fill="#fff" fill-opacity="${i % 2 ? 0.1 : 0.2}"/>`).join('')
    case 'roof':
      return Array.from({ length: 14 }, (_, i) => `<rect x="${i * 30}" y="0" width="14" height="300" fill="#fff" fill-opacity=".22"/>`).join('')
    case 'pipe':
      return Array.from({ length: 4 }, (_, i) => `<rect x="30" y="${25 + i * 65}" width="340" height="44" rx="22" fill="#fff" fill-opacity=".45"/>`).join('')
    case 'cement':
      return '<rect x="110" y="50" width="180" height="210" rx="14" fill="#fff" fill-opacity=".3"/><rect x="135" y="100" width="130" height="50" rx="6" fill="#fff" fill-opacity=".4"/>'
    case 'sand':
      return Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 300}" r="${4 + (i % 5) * 2}" fill="#fff" fill-opacity=".25"/>`).join('')
    case 'glass':
      return '<rect x="60" y="40" width="130" height="220" fill="#fff" fill-opacity=".4"/><rect x="210" y="40" width="130" height="220" fill="#fff" fill-opacity=".3"/>'
    default:
      return '<circle cx="200" cy="150" r="80" fill="#fff" fill-opacity=".3"/>'
  }
}

export const illustrationFor = (listing) => {
  const key = materialKey(listing)
  const [a, b] = THEME[key]
  const label = (listing?.materialType || 'Construction material').replace(/[<>&"]/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/>${pattern(key)}<rect x="0" y="252" width="400" height="48" fill="#000" fill-opacity=".35"/><text x="16" y="283" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#fff">${label}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

// Candidate sources, in the order SmartImage tries them
export const imageCandidates = (listing, index = 0) => {
  const list = []
  const own = listing?.photos?.[index]
  if (own) list.push(own)
  list.push(`/materials/${materialKey(listing)}.jpg`)
  list.push(illustrationFor(listing))
  return list
}
