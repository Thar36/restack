// Transport booking: demo rate card + fare estimate

export const TRUCKS = [
  { id: 'ace', name: 'Tata Ace', emoji: '🚐', capacityKg: 750, base: 350, perKm: 18 },
  { id: '407', name: 'Tata 407', emoji: '🚚', capacityKg: 2500, base: 800, perKm: 28 },
  { id: '10w', name: '10-Wheeler', emoji: '🚛', capacityKg: 16000, base: 4000, perKm: 55 },
]

// Straight-line (haversine) distance understates road distance
const ROAD_FACTOR = 1.25
export const DEFAULT_DISTANCE_KM = 10

export const roadDistanceKm = (straightKm) =>
  Math.max(1, (straightKm ?? DEFAULT_DISTANCE_KM) * ROAD_FACTOR)

export const estimateFare = (truck, straightKm) => {
  const km = roadDistanceKm(straightKm)
  return Math.round((truck.base + truck.perKm * km) / 10) * 10
}

// Smallest truck that can carry the load (falls back to the largest)
export const recommendTruck = (kg) =>
  TRUCKS.find((t) => t.capacityKg >= kg) || TRUCKS[TRUCKS.length - 1]
