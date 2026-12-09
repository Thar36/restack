import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import useUserLocation from '../hooks/useUserLocation';
import { calculateDistance } from '../utils/distance';
import SmartImage from '../components/SmartImage';
import CheckoutModal from '../components/CheckoutModal';
import TruckPicker from '../components/TruckPicker';
import DemoTag from '../components/DemoTag';
import { FeaturedRibbon, VerifiedBadge } from '../components/ListingBadges';
import { PRICING, calcSecurePay, formatINR } from '../utils/monetization';
import { TRUCKS, estimateFare, recommendTruck, DEFAULT_DISTANCE_KM } from '../utils/transport';
import { kgPerUnit } from '../utils/materialWeights';

export default function ListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings, currentUser, placeOrder, isFeatured, isVerified } = useContext(AppContext);
  const { location: userLocation } = useUserLocation();
  const [showOffer, setShowOffer] = useState(false);
  const [offerPrice, setOfferPrice] = useState('');
  const [qty, setQty] = useState(1);
  const [wantTransport, setWantTransport] = useState(false);
  const [truckId, setTruckId] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const listing = listings.find(l => l.id === parseInt(id));

  if (!listing) return <div className="p-8 text-center">Listing not found</div>;

  const maxQty = Number(listing.quantity) || 1;
  const safeQty = Math.min(Math.max(parseInt(qty) || 0, 0), maxQty);

  // Distance: live from the user's location if we have it, else the stored value, else a default
  const liveKm = userLocation && listing.lat != null && listing.lng != null
    ? calculateDistance(userLocation.lat, userLocation.lng, listing.lat, listing.lng)
    : listing.distanceKm;
  const distanceKm = liveKm ?? DEFAULT_DISTANCE_KM;
  const distanceAssumed = liveKm == null;

  const loadKg = safeQty * kgPerUnit(listing);
  const truck = TRUCKS.find(t => t.id === truckId) || recommendTruck(loadKg);
  const transportFare = wantTransport ? estimateFare(truck, distanceKm) : 0;
  const bill = calcSecurePay({ price: listing.price, qty: safeQty, transportFare });
  const saving = listing.marketPrice && listing.marketPrice > listing.price
    ? (listing.marketPrice - listing.price) * safeQty
    : 0;

  const items = [
    { label: `${listing.title}`, note: `${safeQty} ${listing.unit} × ${formatINR(listing.price)}`, amount: bill.materialCost },
    { label: 'ReStack platform fee', note: `${(PRICING.commissionRate * 100).toFixed(0)}% — covers escrow & buyer protection`, amount: bill.fee },
    ...(wantTransport
      ? [{ label: `Transport — ${truck.name}`, note: `≈ ${distanceKm.toFixed(0)} km`, amount: transportFare }]
      : []),
  ];

  const openCheckout = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setShowCheckout(true);
  };

  const handlePaid = () =>
    placeOrder({
      listingId: listing.id,
      title: listing.title,
      qty: safeQty,
      unit: listing.unit,
      materialCost: bill.materialCost,
      fee: bill.fee,
      transportFare,
      truck: wantTransport ? truck.name : null,
      total: bill.total,
    });

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="relative mb-4">
        <SmartImage listing={listing} className="w-full h-64 object-cover rounded-xl" />
        {isFeatured(listing) && <FeaturedRibbon className="absolute top-3 left-3" />}
      </div>
      <h1 className="text-2xl font-bold mb-1">{listing.title}</h1>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {isVerified(listing) && <VerifiedBadge />}
        {listing.phoneVerified && <span className="text-xs text-green-700">✅ Phone-verified seller</span>}
      </div>

      {/* Savings Box */}
      {listing.marketPrice && listing.marketPrice > listing.price && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
          <h3 className="text-lg font-semibold text-green-800 mb-3">💰 Savings Calculator</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Market Price:</p>
              <p className="text-lg font-bold text-gray-900">₹{listing.marketPrice}/{listing.unit}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">ReStack Price:</p>
              <p className="text-lg font-bold text-orange-500">₹{listing.price}/{listing.unit}</p>
            </div>
          </div>
          <div className="border-t pt-3">
            <p className="text-sm text-gray-600 mb-1">You Save:</p>
            <p className="text-2xl font-bold text-green-600">₹{listing.marketPrice - listing.price} per {listing.unit}</p>
          </div>
        </div>
      )}

      <p className="mb-1">Grade: {listing.grade} — {listing.gradeLabel}</p>
      <p className="mb-1">Quantity: {listing.quantity} {listing.unit}</p>
      <p className="mb-1">Location: {listing.location}</p>
      <p className="mb-1">Distance: {liveKm != null ? Number(liveKm).toFixed(1) : listing.distanceKm} km · {listing.estimatedTravelTime}</p>
      <p className="mb-3">Transport: {listing.transportHint}</p>

      <div className="mb-4 rounded-lg bg-gray-100 p-3">
        <div className="flex items-center justify-between">
          <p className="font-bold">Trust Score: 80%</p>
          <DemoTag />
        </div>
        <p className="text-green-700">✅ Phone Verified · {listing.totalSuccessfulSales || 12} Successful Sales</p>
        {listing.isRepeatSeller && <p className="text-blue-700">🏅 Repeat Seller</p>}
      </div>

      {/* Order builder */}
      <div className="mb-4 space-y-4 rounded-xl border-2 border-primary/30 bg-orange-50/40 p-4">
        <div>
          <label htmlFor="qty" className="mb-1 block text-sm font-medium text-gray-700">
            How many {listing.unit} do you need? <span className="text-gray-400">(max {maxQty})</span>
          </label>
          <input
            id="qty"
            type="number"
            min="1"
            max={maxQty}
            value={qty}
            onChange={e => setQty(e.target.value)}
            className="w-full rounded-lg border px-3 py-2"
          />
          {saving > 0 && safeQty > 0 && (
            <p className="mt-2 text-lg font-bold text-green-600">Total Savings: ₹{saving.toLocaleString('en-IN')}</p>
          )}
        </div>

        <TruckPicker
          enabled={wantTransport}
          onToggle={setWantTransport}
          truckId={truck.id}
          onSelect={setTruckId}
          distanceKm={distanceKm}
          distanceAssumed={distanceAssumed}
          loadKg={loadKg}
        />

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Estimated total (incl. {(PRICING.commissionRate * 100).toFixed(0)}% fee{wantTransport ? ' & transport' : ''})</span>
          <span className="text-xl font-bold text-primary">{formatINR(bill.total)}</span>
        </div>

        <button
          onClick={openCheckout}
          disabled={safeQty < 1}
          className="block w-full rounded-xl bg-primary py-3 text-center font-bold text-white hover:bg-orange-600 disabled:opacity-50"
        >
          🔒 Buy with Secure Pay
        </button>
        {!currentUser && <p className="text-center text-xs text-gray-500">You'll be asked to log in first.</p>}
      </div>

      <p className="mb-2 text-center text-xs uppercase tracking-wide text-gray-400">Or contact the seller directly</p>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <a href={"tel:" + listing.sellerPhone} className="block rounded-xl border border-gray-300 py-3 text-center font-semibold text-gray-800 hover:bg-gray-50">Call Seller</a>
        <a href={"https://wa.me/91" + listing.sellerPhone} className="block rounded-xl bg-green-500 py-3 text-center font-semibold text-white hover:bg-green-600">WhatsApp Seller</a>
      </div>
      {listing.negotiable && (
        <button onClick={() => setShowOffer(!showOffer)} className="block w-full bg-blue-500 text-white text-center py-3 rounded-xl mb-2 font-bold">Make an Offer</button>
      )}
      {showOffer && (
        <div className="border rounded-xl p-4 mb-4">
          <p className="font-bold mb-2">Your Offer</p>
          <input type="number" placeholder="Enter offer price ₹" value={offerPrice} onChange={e => setOfferPrice(e.target.value)} className="w-full border rounded-lg px-3 py-2 mb-2" />
          <a href={"https://wa.me/91" + listing.sellerPhone + "?text=" + encodeURIComponent("Hi, I want to offer ₹" + offerPrice + " for " + listing.title + " on ReStack")} className="block w-full bg-green-500 text-white text-center py-2 rounded-lg font-bold">Send Offer via WhatsApp</a>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-gray-500">
        Direct deals happen outside ReStack and aren't covered by escrow. <Link to="/pricing" className="text-primary underline">How Secure Pay works</Link>
      </p>

      {showCheckout && (
        <CheckoutModal
          title="Secure Pay checkout"
          subtitle={listing.title}
          secure
          items={items}
          total={bill.total}
          payLabel="Pay"
          successTitle="Payment held in escrow"
          successMessage={
            wantTransport
              ? `Your ${truck.name} is booked. The seller is notified and the funds are released to them once you confirm delivery.`
              : 'The seller is notified. Funds are released to them once you confirm you received the material.'
          }
          onPaid={handlePaid}
          onClose={() => setShowCheckout(false)}
        />
      )}
    </div>
  );
}
