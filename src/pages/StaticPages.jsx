import { useState } from 'react'
import { Link } from 'react-router-dom'

function Page({ title, children, updated }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold text-gray-900">{title}</h1>
      {updated && <p className="mb-6 text-sm text-gray-500">Last updated: {updated}</p>}
      <div className="space-y-4 leading-relaxed text-gray-700">{children}</div>
    </div>
  )
}

const H = ({ children }) => <h2 className="pt-2 text-xl font-semibold text-gray-900">{children}</h2>

export function About() {
  return (
    <Page title="About ReStack">
      <p>India's construction sector throws away enormous volumes of usable material — leftover cement bags, unused bricks, offcuts of steel and tile — while other builders pay full market price for the same things. ReStack connects the two.</p>
      <H>What we do</H>
      <p>Sellers list surplus and reusable material. Buyers find it nearby, pay through escrow with Secure Pay, and can book transport in the same flow. Every deal keeps material out of landfill and avoids the emissions of producing it again.</p>
      <H>Why it matters</H>
      <p>Cement, steel and bricks carry a heavy embodied-carbon cost. Reusing what already exists is the cheapest and fastest way to cut that cost, which supports UN Sustainable Development Goal 12 (Responsible Consumption and Production).</p>
      <p className="rounded-lg bg-yellow-50 px-4 py-3 text-sm text-yellow-800">ReStack is a student prototype. Some figures on the site (impact numbers, trust scores, analytics) are labelled demo data.</p>
      <p><Link to="/pricing" className="font-semibold text-primary hover:underline">See how ReStack makes money →</Link></p>
    </Page>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <Page title="Contact us">
      <p>Questions, partnership ideas or feedback? Send us a message. This is a prototype, so the form below does not send email.</p>
      {sent ? (
        <div className="rounded-xl bg-green-50 px-4 py-6 text-center text-green-800">Thanks — your message was recorded (demo only).</div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-3">
          <input required placeholder="Your name" className="w-full rounded-lg border px-3 py-2" />
          <input required type="email" placeholder="Email" className="w-full rounded-lg border px-3 py-2" />
          <textarea required rows={4} placeholder="How can we help?" className="w-full rounded-lg border px-3 py-2" />
          <button className="rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-orange-600">Send message</button>
        </form>
      )}
    </Page>
  )
}

export function Terms() {
  return (
    <Page title="Terms of Service" updated="Placeholder — prototype">
      <p className="rounded-lg bg-yellow-50 px-4 py-3 text-sm text-yellow-800">These terms are placeholder text for a prototype and are not legal advice. Have them reviewed before any real launch.</p>
      <H>1. Using ReStack</H>
      <p>ReStack is a marketplace that lets users list and buy construction materials. Sellers are responsible for the accuracy of their listings, including quantity, grade and condition.</p>
      <H>2. Secure Pay</H>
      <p>When a purchase is made through Secure Pay, the buyer's payment is held in escrow and released to the seller after the buyer confirms delivery. A platform fee applies to completed Secure Pay transactions.</p>
      <H>3. Listings, Featured and Verified</H>
      <p>Featured listings are paid placements for a fixed period. The ReStack Verified badge indicates that a ReStack inspector reviewed the material on site at the time of inspection.</p>
      <H>4. Transport</H>
      <p>Transport bookings are fulfilled by independent partners. Fares shown before booking are estimates.</p>
      <H>5. Liability</H>
      <p>ReStack is provided as-is during the prototype phase.</p>
    </Page>
  )
}

export function Privacy() {
  return (
    <Page title="Privacy Policy" updated="Placeholder — prototype">
      <p className="rounded-lg bg-yellow-50 px-4 py-3 text-sm text-yellow-800">This policy is placeholder text for a prototype and is not legal advice.</p>
      <H>What we collect</H>
      <p>Account details you provide (name, email, phone), the listings and requirements you post, and, if you allow it, your device location to show nearby materials and estimate distances.</p>
      <H>How we use it</H>
      <p>To run the marketplace: showing listings, sorting by distance, contacting sellers and processing demo orders. Location is used in your browser to calculate distances.</p>
      <H>Storage</H>
      <p>Account and listing data are stored with our backend provider (Supabase). Demo orders, boosts and plan status are stored locally in your browser.</p>
      <H>Your choices</H>
      <p>You can deny location access and still browse everything. To delete your account or data, contact us.</p>
    </Page>
  )
}
