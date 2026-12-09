import { useEffect, useState } from 'react'
import { formatINR } from '../utils/monetization'

const METHODS = ['UPI', 'Card', 'Netbanking']

// Mock payment sheet (no real money moves). Used for Secure Pay, Boost, Verified and Seller Pro.
export default function CheckoutModal({
  title,
  subtitle,
  items,
  total,
  payLabel,
  secure = false,
  successTitle = 'Payment successful',
  successMessage,
  onPaid,
  onClose,
  children,
}) {
  const [step, setStep] = useState('review') // review | processing | done
  const [method, setMethod] = useState('UPI')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && step !== 'processing' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, step])

  const pay = () => {
    setStep('processing')
    setTimeout(() => {
      setResult(onPaid?.() ?? null)
      setStep('done')
    }, 1400)
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && step !== 'processing' && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-label={title} className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white shadow-xl sm:rounded-2xl">
        {step === 'done' ? (
          <div className="p-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg className="h-9 w-9 text-green-600" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{successTitle}</h2>
            {result?.id && <p className="mt-1 text-sm font-mono text-gray-500">Order {result.id}</p>}
            <p className="mt-3 text-sm text-gray-600">{successMessage}</p>
            <p className="mt-4 rounded-lg bg-yellow-50 px-3 py-2 text-xs text-yellow-800">
              Demo checkout — no real payment was made.
            </p>
            <button onClick={onClose} className="mt-5 w-full rounded-xl bg-primary py-3 font-semibold text-white hover:bg-orange-600">
              Done
            </button>
          </div>
        ) : (
          <div className="p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
              </div>
              <button onClick={onClose} disabled={step === 'processing'} aria-label="Close" className="text-2xl leading-none text-gray-400 hover:text-gray-700">×</button>
            </div>

            {secure && (
              <p className="mb-4 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs text-green-800">
                🔒 <span><strong>ReStack Secure Pay</strong> — your money is held in escrow and released to the seller after you confirm delivery.</span>
              </p>
            )}

            {children}

            <div className="my-4 divide-y rounded-xl border">
              {items.map((it) => (
                <div key={it.label} className="flex items-start justify-between gap-3 px-4 py-2.5 text-sm">
                  <div>
                    <p className="text-gray-800">{it.label}</p>
                    {it.note && <p className="text-xs text-gray-500">{it.note}</p>}
                  </div>
                  <p className="whitespace-nowrap font-medium text-gray-900">{formatINR(it.amount)}</p>
                </div>
              ))}
              <div className="flex items-center justify-between bg-gray-50 px-4 py-3">
                <p className="font-bold text-gray-900">Total</p>
                <p className="text-xl font-bold text-primary">{formatINR(total)}</p>
              </div>
            </div>

            <div className="mb-4 flex gap-2">
              {METHODS.map((m) => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`flex-1 rounded-lg border py-2 text-sm font-medium ${method === m ? 'border-primary bg-orange-50 text-primary' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              onClick={pay}
              disabled={step === 'processing'}
              className="w-full rounded-xl bg-primary py-3 font-bold text-white hover:bg-orange-600 disabled:opacity-70"
            >
              {step === 'processing' ? 'Processing…' : `${payLabel || 'Pay'} ${formatINR(total)}`}
            </button>
            <p className="mt-3 text-center text-xs text-gray-400">Test mode · no real money is charged</p>
          </div>
        )}
      </div>
    </div>
  )
}
