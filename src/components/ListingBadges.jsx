export function FeaturedRibbon({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded bg-orange-500 px-2 py-1 text-xs font-bold text-white shadow ${className}`}
    >
      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
      </svg>
      Featured
    </span>
  )
}

export function VerifiedBadge({ className = '' }) {
  return (
    <span
      title="Quality inspected on-site by ReStack"
      className={`inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800 ${className}`}
    >
      <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M10 1.2l6.5 2.3v5.2c0 4.1-2.7 7.6-6.5 9.1-3.8-1.5-6.5-5-6.5-9.1V3.5L10 1.2zm3.1 6.3l-3.6 3.7-1.6-1.6-1.1 1.1 2.7 2.7 4.7-4.8-1.1-1.1z" clipRule="evenodd" />
      </svg>
      ReStack Verified
    </span>
  )
}
