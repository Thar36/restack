import { Link } from 'react-router-dom'

export default function Footer() {
  const col = 'space-y-2 text-sm'
  const link = 'text-gray-400 hover:text-white transition-colors'
  return (
    <footer className="mt-16 bg-secondary text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className="text-2xl font-bold text-primary">ReStack</p>
          <p className="mt-2 max-w-sm text-sm text-gray-300">
            Surplus and reusable construction materials, matched to the builders nearby who need them — cheaper for buyers, less waste for everyone.
          </p>
          <p className="mt-3 text-xs text-gray-400">Supporting UN SDG 12: Responsible Consumption &amp; Production</p>
        </div>
        <div>
          <p className="mb-3 font-semibold">Company</p>
          <ul className={col}>
            <li><Link to="/about" className={link}>About</Link></li>
            <li><Link to="/pricing" className={link}>Pricing</Link></li>
            <li><Link to="/contact" className={link}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold">Legal &amp; explore</p>
          <ul className={col}>
            <li><Link to="/terms" className={link}>Terms</Link></li>
            <li><Link to="/privacy" className={link}>Privacy</Link></li>
            <li><Link to="/listings" className={link}>Browse materials</Link></li>
            <li><Link to="/post" className={link}>Post material</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} ReStack. Prototype — some figures on this site are demo data.
      </div>
    </footer>
  )
}
