import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Star,
  Check,
  X,
  MapPin,
  Globe,
  Calendar,
  Building2,
  User,
  MessageCircle,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { TOURS } from '../data/toursData';
import { useApp } from '../context/AppContext';
import {
  calculateBookingTotal,
  validateBookingInput,
  buildWhatsAppBookingUrl,
  formatPrice,
} from '../utils/toursLogic';
import TourCard from '../components/TourCard';

export default function TourDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { currency, addBooking, reviews } = useApp();

  const tour = TOURS.find((t) => t.slug === slug);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [privateTransfer, setPrivateTransfer] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [hotelName, setHotelName] = useState('');
  const [date, setDate] = useState('2026-11-20');
  const [error, setError] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  if (!tour) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-bold text-slate-900">Tour Not Found</h1>
        <p className="text-sm text-slate-700">
          The requested tour URL could not be found. Browse all available excursions below.
        </p>
        <Link
          to="/tours"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2342] text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Tours</span>
        </Link>
      </div>
    );
  }

  const activePhoto = selectedImage || tour.image;
  const calc = calculateBookingTotal({
    basePriceEur: tour.priceEur,
    adults,
    children,
    privateTransfer,
    currency,
  });
  const totalFormatted = `${calc.currencySymbol}${calc.displayTotal.toFixed(2)}`;

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingInput({ hotelName, date, customerName });
    if (!validation.valid) {
      setError(validation.error || 'Please fill in your hotel and date.');
      return;
    }
    setError(null);
    const created = addBooking({
      tourId: tour.id,
      tourSlug: tour.slug,
      tourTitle: tour.title,
      tourImage: tour.image,
      adults,
      children,
      hotelName: hotelName.trim(),
      date,
      totalFormatted,
      customerName: customerName.trim() || undefined,
    });
    setConfirmedId(created.id);
  };

  const whatsappUrl = buildWhatsAppBookingUrl({
    tourTitle: tour.title,
    adults,
    children,
    hotelName: hotelName || 'Hurghada Hotel',
    date: date || 'Upcoming',
    totalFormatted,
    customerName,
  });

  const relatedTours = TOURS.filter(
    (t) => t.categoryId === tour.categoryId && t.id !== tour.id
  ).slice(0, 3);

  const tourReviews = reviews.filter((r) => r.categoryId === tour.categoryId);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Breadcrumb & Header Banner */}
      <div className="bg-[#0B192C] text-white py-10 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <Link to="/" className="hover:text-amber-400">Home</Link>
            <span>/</span>
            <Link to="/tours" className="hover:text-amber-400">Tours</Link>
            <span>/</span>
            <Link to={`/tours?category=${tour.categoryId}`} className="hover:text-amber-400">
              {tour.categoryName}
            </Link>
            <span>/</span>
            <span className="text-amber-400 font-semibold truncate">{tour.shortTitle}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-amber-400">{tour.categoryName}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-slate-200">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{tour.duration}</span>
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-slate-200">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <strong className="text-white tabular-nums">{tour.rating.toFixed(1)}</strong>
                  <span>({tour.reviewsCount} verified reviews)</span>
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                {tour.title}
              </h1>
            </div>

            <div className="bg-white/10 border border-white/20 rounded-2xl px-5 py-3 flex items-center gap-4 shrink-0">
              <div>
                <span className="block text-xs text-slate-300">Price per adult</span>
                <span className="font-mono text-3xl font-bold text-amber-400 tabular-nums">
                  {formatPrice(tour.priceEur, currency)}
                </span>
              </div>
              <div className="text-xs text-slate-200 border-l border-white/20 pl-4">
                <div>Free Hotel Pickup</div>
                <div className="text-emerald-300 font-semibold">Instant Confirmation</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Layout: Left Details + Right Sticky Contiguous Purchase Module */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Photo Gallery Viewer */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-3">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-900">
                <img
                  src={activePhoto}
                  alt={tour.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {tour.gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {tour.gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activePhoto === imgUrl
                          ? 'border-[#B45309] ring-2 ring-amber-500/30'
                          : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${tour.shortTitle} view ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Overview & Highlights */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
              <div className="space-y-3">
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  Tour Overview
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {tour.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  Key Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-800"
                    >
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pickup & Guide Languages */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/90 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#92400E]">
                    <MapPin className="w-4 h-4" />
                    <span>Pickup & Transfer Schedule</span>
                  </div>
                  <p className="text-xs text-slate-800 font-medium">{tour.pickupInfo}</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <Globe className="w-4 h-4 text-[#0F2342]" />
                    <span>Live Guide Languages</span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">{tour.languages.join(' · ')}</p>
                </div>
              </div>
            </div>

            {/* Step-by-Step Itinerary */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                Full Day-by-Day / Hour-by-Hour Program
              </h2>
              <div className="space-y-4">
                {tour.itinerary.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <div className="px-3 py-1.5 rounded-lg bg-[#0F2342] text-amber-400 font-mono text-xs font-bold whitespace-nowrap shrink-0">
                      {step.time}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif font-bold text-base text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Included & Excluded */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  What’s Included
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-800">
                  {tour.included.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  Not Included
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {tour.excluded.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Contiguous Purchase & Booking Module (4 cols) */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-md lg:sticky lg:top-28 space-y-5">
            <div className="pb-4 border-b border-slate-200 flex items-baseline justify-between">
              <div>
                <span className="text-xs font-bold text-[#B45309] block">Direct Agency Rate</span>
                <span className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
                  {totalFormatted}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-600">
                {adults} Adult(s), {children} Child(ren)
              </span>
            </div>

            {confirmedId ? (
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <div className="text-xs font-mono font-bold text-emerald-800">
                  CONFIRMED · #{confirmedId}
                </div>
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  Booking Registered!
                </h3>
                <p className="text-xs text-slate-700">
                  Pickup at <strong>{hotelName}</strong> on <strong>{date}</strong>. Pay cash on tour day.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#16A34A] text-white text-xs font-bold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm Pickup Time via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmedId(null)}
                  className="text-xs font-bold text-slate-700 underline cursor-pointer"
                >
                  Modify Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Adults (12+ yrs) — {formatPrice(tour.priceEur, currency)} / person
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 6].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setAdults(n)}
                        className={`py-2 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                          adults === n
                            ? 'bg-[#0F2342] text-white border-[#0F2342]'
                            : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Children (Under 11 — 50% Discount)
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setChildren(n)}
                        className={`py-2 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                          children === n
                            ? 'bg-[#0F2342] text-white border-[#0F2342]'
                            : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="detail-guest" className="block text-xs font-bold text-slate-800 mb-1">
                    Your Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      id="detail-guest"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="detail-hotel" className="block text-xs font-bold text-slate-800 mb-1">
                    Hotel Name & Room Number *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      id="detail-hotel"
                      type="text"
                      value={hotelName}
                      onChange={(e) => setHotelName(e.target.value)}
                      placeholder="e.g. Jaz Aquamarine Room 412"
                      className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="detail-date" className="block text-xs font-bold text-slate-800 mb-1">
                    Preferred Tour Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      id="detail-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privateTransfer}
                    onChange={(e) => setPrivateTransfer(e.target.checked)}
                    className="rounded border-slate-300 text-[#0F2342]"
                  />
                  <span>Add Private Limousine Hotel Transfer (+€15)</span>
                </label>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold transition-colors cursor-pointer shadow-xs"
                >
                  Confirm Online Reservation
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Instantly via WhatsApp</span>
                </a>
              </form>
            )}

            <div className="pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Free cancellation up to 24 hours before hotel pickup.</span>
            </div>
          </aside>
        </div>

        {/* Related Tours in Same Category */}
        {relatedTours.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                More in {tour.categoryName}
              </h2>
              <Link
                to={`/tours?category=${tour.categoryId}`}
                className="text-xs font-bold text-[#B45309] hover:underline"
              >
                View All {tour.categoryName} Tours →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTours.map((rt) => (
                <TourCard key={rt.id} tour={rt} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
