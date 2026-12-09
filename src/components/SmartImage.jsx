import { useEffect, useState } from 'react'
import { imageCandidates } from '../utils/materialImages'

// <img> that falls back to a local photo, then a generated illustration, instead of breaking
export default function SmartImage({ listing, index = 0, className = '', alt }) {
  const candidates = imageCandidates(listing, index)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => setAttempt(0), [listing?.id, listing?.photos?.[index]]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <img
      src={candidates[Math.min(attempt, candidates.length - 1)]}
      alt={alt || listing?.title || 'Material'}
      loading="lazy"
      className={className}
      onError={() => setAttempt((a) => Math.min(a + 1, candidates.length - 1))}
    />
  )
}
