import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Award,
  ShieldCheck,
  Compass,
  Star,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  CheckCircle2,
  Play,
} from 'lucide-react';
import {
  TOURS,
  CATEGORIES,
  MARKETS_SERVED,
  COMPANY_INFO,
} from '../data/toursData';
import {
  getCategoryCounts,
  calculateBookingTotal,
  validateBookingInput,
  buildWhatsAppBookingUrl,
  formatPrice,
} from '../utils/toursLogic';
import { useApp } from '../context/AppContext';
import TourCard from '../components/TourCard';

export default function HomePage() {
  const { currency, reviews, addBooking, setActiveBookingModalTourSlug } = useApp();

  // Category slider page offset
  const categoriesWithCounts = getCategoryCounts(TOURS, CATEGORIES);
  const [catStartIndex, setCatStartIndex] = useState(0);
  const visibleCategories = [
    categoriesWithCounts[catStartIndex % categoriesWithCounts.length],
    categoriesWithCounts[(catStartIndex + 1) % categoriesWithCounts.length],
    categoriesWithCounts[(catStartIndex + 2) % categoriesWithCounts.length],
    categoriesWithCounts[(catStartIndex + 3) % categoriesWithCounts.length],
  ];

  const featuredTours = TOURS.filter((t) => t.featured);
  const tourOfMonth = TOURS.find((t) => t.isTourOfMonth) || TOURS[6];

  // Tour of the Month interactive booking state
  const [tomAdults, setTomAdults] = useState(1);
  const [tomChildren, setTomChildren] = useState(0);
  const [tomHotel, setTomHotel] = useState('');
  const [tomDate, setTomDate] = useState('2026-11-18');
  const [tomShowDetails, setTomShowDetails] = useState(false);
  const [tomError, setTomError] = useState<string | null>(null);
  const [tomConfirmedId, setTomConfirmedId] = useState<string | null>(null);

  const tomCalc = calculateBookingTotal({
    basePriceEur: tourOfMonth.priceEur,
    adults: tomAdults,
    children: tomChildren,
    currency,
  });
  const tomTotalFormatted = `${tomCalc.currencySymbol}${tomCalc.displayTotal.toFixed(2)}`;

  const handleTomBook = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateBookingInput({ hotelName: tomHotel, date: tomDate });
    if (!check.valid) {
      setTomError(check.error || 'Please enter your hotel name and date.');
      return;
    }
    setTomError(null);
    const created = addBooking({
      tourId: tourOfMonth.id,
      tourSlug: tourOfMonth.slug,
      tourTitle: tourOfMonth.title,
      tourImage: tourOfMonth.image,
      adults: tomAdults,
      children: tomChildren,
      hotelName: tomHotel.trim(),
      date: tomDate,
      totalFormatted: tomTotalFormatted,
    });
    setTomConfirmedId(created.id);
  };

  const tomWhatsAppUrl = buildWhatsAppBookingUrl({
    tourTitle: tourOfMonth.title,
    adults: tomAdults,
    children: tomChildren,
    hotelName: tomHotel || 'Hurghada Hotel',
    date: tomDate || 'Upcoming',
    totalFormatted: tomTotalFormatted,
  });

  return (
    <div className="space-y-0">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B192C] text-white overflow-hidden">
        {/* Background Image with Measured Dark Scrim for High Contrast */}
        <div className="absolute inset-0">
          <img
            src="/assets/extracted/tour-cairo.jpg"
            alt="Giza Pyramids Egypt"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/80 to-[#0B192C]/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headline, Description, Actions & Stats */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-amber-400">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Top 10 Travel Agency Since {COMPANY_INFO.establishedYear}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-white">
                Discover the{' '}
                <span className="text-amber-400 block sm:inline">Magic of Egypt</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
                Experience unforgettable adventures with Egypt’s premier travel agency. From ancient pyramids and Luxor temples to pristine Red Sea coral reefs, we craft journeys that inspire.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/tours"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold transition-colors shadow-lg whitespace-nowrap"
                >
                  <span>Explore All {TOURS.length} Tours</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F2342] text-sm font-bold transition-colors shadow-md whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-[#0F2342]" />
                  <span>View Gallery</span>
                </Link>
              </div>

              {/* Hero KPI Stats Strip */}
              <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-6 max-w-md">
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                    {COMPANY_INFO.yearsExperience}
                  </div>
                  <div className="text-xs font-medium text-slate-300 mt-0.5">Years Experience</div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                    {COMPANY_INFO.happyCustomers}
                  </div>
                  <div className="text-xs font-medium text-slate-300 mt-0.5">Happy Customers</div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                    {COMPANY_INFO.tourPackages}
                  </div>
                  <div className="text-xs font-medium text-slate-300 mt-0.5">Tour Packages</div>
                </div>
              </div>
            </div>

            {/* Right Column: Spotlight Feature Image Card matching reference */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Link
                to="/tours/cultural-tour-to-cairo-ancient-wonders"
                className="group relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-300"
              >
                <img
                  src="/assets/extracted/gallery-1.jpg"
                  alt="Giza Pyramids Sunset Camel Caravan"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <span className="text-xs font-bold text-amber-400 block mb-1">
                      Signature Excursion
                    </span>
                    <h2 className="font-serif text-2xl font-bold">Giza Pyramids Tour</h2>
                    <p className="text-sm text-slate-200 font-medium tabular-nums">
                      From {formatPrice(77, currency)} per person
                    </p>
                  </div>
                  <span className="px-3.5 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold whitespace-nowrap">
                    View Tour →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TOUR CATEGORIES SECTION */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#B45309] mb-1">
                <Compass className="w-4 h-4" />
                <span>Explore By Interest</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
                Tour Categories
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCatStartIndex((prev) => (prev - 1 + categoriesWithCounts.length) % categoriesWithCounts.length)
                }
                aria-label="Previous categories"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCatStartIndex((prev) => (prev + 1) % categoriesWithCounts.length)
                }
                aria-label="Next categories"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <Link
                to="/tours"
                className="ml-2 px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
              >
                All 10 Categories →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/tours?category=${cat.id}`}
                className="group relative h-80 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm hover:shadow-lg transition-all"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/95 via-[#0B192C]/45 to-slate-950/20" />
                <div className="absolute top-3.5 right-3.5 bg-[#D97706] text-white text-xs font-bold px-3 py-1 rounded-md shadow-xs tabular-nums">
                  {cat.count} {cat.count === 1 ? 'Tour' : 'Tours'}
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                  <h3 className="font-serif text-xl font-bold group-hover:text-amber-300 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                    {cat.shortDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick Category Jump Bar for all 10 categories */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 mr-2">Direct Category Links:</span>
            {categoriesWithCounts.map((c) => (
              <Link
                key={c.id}
                to={`/tours?category=${c.id}`}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0F2342] text-slate-800 hover:text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                {c.name} ({c.count})
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED TOURS SECTION */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="block text-xs font-bold text-[#B45309] mb-1">
                Handpicked Excursions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
                Featured Tours
              </h2>
            </div>
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-xs font-bold transition-colors shadow-2xs self-start sm:self-auto whitespace-nowrap"
            >
              <span>View All {TOURS.length} Tours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SWIMMING WITH DOLPHINS BANNER + WHY CHOOSE US */}
      <section className="relative bg-[#0B2545] text-white overflow-hidden">
        <div className="relative py-20 lg:py-24 border-b border-white/10">
          <div className="absolute inset-0">
            <img
              src="/assets/extracted/dolphin-banner-full.jpg"
              alt="Swimming with Dolphins in the Red Sea"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B2545]/75 via-[#0B2545]/65 to-[#0F2342]/95" />
          </div>

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <span className="text-xs font-bold text-amber-400 tracking-wide">
              Red Sea Marine Encounter
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Swimming with Dolphins
            </h2>
            <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
              Anyone who has ever come into contact with the gentle marine mammals underwater will not want to miss this experience in a hurry. We offer first-class snorkeling tours and interactive lagoon sessions to make this dream come true.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveBookingModalTourSlug('swimming-with-dolphins-open-sea-dolphin-house')
                }
                className="px-6 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold shadow-lg transition-colors cursor-pointer"
              >
                Request Now — From {formatPrice(28, currency)}
              </button>
              <Link
                to="/tours/swimming-with-dolphins-open-sea-dolphin-house"
                className="px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-bold transition-colors"
              >
                View Dolphin Tours →
              </Link>
            </div>
          </div>
        </div>

        {/* Why Choose Us Subsection */}
        <div className="bg-[#0F2342] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold text-amber-400">Why Us</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Why Choose Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-slate-800/70 border border-slate-700/80 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Top 10 Agency</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  5 consecutive years award winner for service excellence in Hurghada
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-800/70 border border-slate-700/80 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Safe & Secure</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Licensed and fully insured marine yachts, safari jeeps, and coaches
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-800/70 border border-slate-700/80 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Expert Guides</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Professional multilingual Egyptologists and PADI diving instructors
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-800/70 border border-slate-700/80 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto">
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">5-Star Reviews</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Over 50,000 happy travelers across Europe and the Middle East
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TOUR OF THE MONTH SPOTLIGHT BOOKING MODULE */}
      <section className="py-16 lg:py-24 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Image Showcase Card */}
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-lg min-h-[380px] bg-slate-900 flex flex-col justify-end">
              <img
                src="/assets/extracted/hulahula-large.jpg"
                alt={tourOfMonth.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
              <div className="relative p-7 text-white space-y-2">
                <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-md">
                  Limited Spots · Daily Departure
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  <Link to={`/tours/${tourOfMonth.slug}`} className="hover:underline">
                    {tourOfMonth.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-200">{tourOfMonth.duration} · Giftun Marine Park</p>
                <div className="pt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-3xl font-bold text-amber-400 tabular-nums">
                    {formatPrice(tourOfMonth.priceEur, currency)}
                  </span>
                  <span className="text-xs text-slate-200">per person</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking Card (High Contrast Light Mode) */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 shadow-sm flex flex-col justify-between">
              <div className="space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs font-bold text-[#B45309] block">
                    Tour of the Month — Experience a Day Full of Magic
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {tourOfMonth.title}
                  </h3>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {tomTotalFormatted}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      Total for {tomAdults} Adult(s), {tomChildren} Child(ren)
                    </span>
                  </div>
                </div>

                {tomConfirmedId ? (
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3 text-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                    <div className="font-serif text-lg font-bold text-slate-900">
                      Reservation Confirmed (#{tomConfirmedId})
                    </div>
                    <p className="text-xs text-slate-700">
                      Pickup from <strong>{tomHotel}</strong> on <strong>{tomDate}</strong> ({tomAdults} Adults, {tomChildren} Children).
                    </p>
                    <button
                      type="button"
                      onClick={() => setTomConfirmedId(null)}
                      className="px-4 py-2 text-xs font-bold text-white bg-[#0F2342] rounded-lg cursor-pointer"
                    >
                      Book Another Date
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleTomBook} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1.5">
                        Adults
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setTomAdults(n)}
                            className={`w-10 h-10 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                              tomAdults === n
                                ? 'bg-[#0F2342] text-white border-[#0F2342]'
                                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1.5">
                        Children (50% Discount)
                      </label>
                      <div className="flex items-center gap-2">
                        {[0, 1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setTomChildren(n)}
                            className={`w-10 h-10 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                              tomChildren === n
                                ? 'bg-[#0F2342] text-white border-[#0F2342]'
                                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="tom-hotel" className="block text-xs font-bold text-slate-800 mb-1">
                          Hotel name
                        </label>
                        <input
                          id="tom-hotel"
                          type="text"
                          value={tomHotel}
                          onChange={(e) => setTomHotel(e.target.value)}
                          placeholder="Enter hotel name"
                          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                        />
                      </div>

                      <div>
                        <label htmlFor="tom-date" className="block text-xs font-bold text-slate-800 mb-1">
                          Date
                        </label>
                        <input
                          id="tom-date"
                          type="date"
                          value={tomDate}
                          onChange={(e) => setTomDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                        />
                      </div>
                    </div>

                    {tomError && (
                      <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                        {tomError}
                      </p>
                    )}

                    <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                      <button
                        type="submit"
                        className="flex-1 py-3 px-4 rounded-xl bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold transition-colors cursor-pointer"
                      >
                        Reserve Instant Spot
                      </button>
                      <a
                        href={tomWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Book via WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>

              {/* Expandable Full Details */}
              <div className="mt-5 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setTomShowDetails((v) => !v)}
                  aria-expanded={tomShowDetails}
                  className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#0F2342] cursor-pointer"
                >
                  <span>{tomShowDetails ? 'Hide full details' : 'Show full details'}</span>
                  {tomShowDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {tomShowDetails && (
                  <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                    <p className="font-semibold text-slate-900">Included in €23 Package:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      {tourOfMonth.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                    <Link
                      to={`/tours/${tourOfMonth.slug}`}
                      className="inline-block pt-1 font-bold text-[#B45309] hover:underline"
                    >
                      Open Dedicated Tour Page (/tours/{tourOfMonth.slug}) →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS & MARKETS WE SERVE */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold text-[#B45309]">Testimonials</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {reviews.slice(0, 3).map((rev) => (
                <article
                  key={rev.id}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between space-y-5 shadow-2xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-800 italic leading-relaxed">
                      “{rev.quote}”
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-slate-200/80">
                    <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-300 text-[#92400E] font-serif font-bold text-sm flex items-center justify-center shrink-0">
                      {rev.initial}
                    </div>
                    <div>
                      <div className="font-serif font-bold text-sm text-slate-900">
                        {rev.name}
                      </div>
                      <div className="text-xs text-slate-600 font-medium">
                        {rev.country} · {rev.tourTitle}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs font-bold transition-colors"
              >
                <span>Read All Verified Client Stories (/testimonials)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Markets We Serve Strip */}
          <div className="pt-12 border-t border-slate-200 text-center space-y-6">
            <h3 className="text-sm font-bold text-slate-700">Markets We Serve</h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {MARKETS_SERVED.slice(0, 6).map((m) => (
                <div
                  key={m.code}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 border border-slate-300 flex items-center gap-2.5 text-sm"
                >
                  <span className="font-mono font-bold text-[#0F2342]">{m.code}</span>
                  <span className="font-semibold text-slate-800">{m.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
