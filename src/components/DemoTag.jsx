// Small label for figures that are illustrative rather than measured
export default function DemoTag({ children = 'Demo data', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-gray-300 bg-gray-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-500 ${className}`}
    >
      {children}
    </span>
  )
}
