import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquareQuote,
  Star,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY_INFO, CATEGORIES } from '../data/toursData';
import { useApp } from '../context/AppContext';

export default function TestimonialsPage() {
  const { reviews, addReview } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [pageIndex, setPageIndex] = useState(0);

  // Add Review Form State
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [tourTitle, setTourTitle] = useState('Super Safari - Ultimate Desert Adventure');
  const [categoryId, setCategoryId] = useState('desert-safari');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const filteredReviews =
    selectedCategory === 'all'
      ? reviews
      : reviews.filter((r) => r.categoryId === selectedCategory);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || country.trim().length < 2 || quote.trim().length < 10) {
      setFormError('Please provide your name, country, and a review of at least 10 characters.');
      return;
    }
    setFormError(null);
    addReview({
      name: name.trim(),
      country: country.trim(),
      countryCode: country.trim().slice(0, 2).toUpperCase(),
      rating,
      tourTitle,
      categoryId,
      quote: quote.trim(),
    });
    setName('');
    setCountry('');
    setQuote('');
    setSubmittedSuccess(true);
    setShowForm(false);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section matching Testimonials reference */}
      <section className="relative bg-[#0B192C] text-white pt-16 pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/extracted/gallery-3.jpg"
            alt="Happy Travelers in Hurghada"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/80 to-[#0B192C]/95" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400">
            <MessageSquareQuote className="w-4 h-4" />
            <span>Client Stories</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            What Our Clients Say
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto">
            Real experiences from real travelers who trusted us with their Egyptian journey
          </p>
        </div>
      </section>

      {/* 2. 3 Overlapping KPI Summary Cards (High Contrast Light Mode) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#B45309] tabular-nums">
              {COMPANY_INFO.averageRating}
            </div>
            <div className="flex items-center justify-center gap-0.5 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <div className="text-xs font-semibold text-slate-700">Average Rating</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#B45309] tabular-nums">
              {COMPANY_INFO.happyCustomers}
            </div>
            <div className="text-xs font-semibold text-slate-700 pt-2">Happy Customers</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#B45309] tabular-nums">
              {COMPANY_INFO.recommendRate}
            </div>
            <div className="text-xs font-semibold text-slate-700 pt-2">Would Recommend</div>
          </div>
        </div>
      </section>

      {/* 3. Filter & Share Story Bar + Reviews Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0F2342] text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              All Reviews ({reviews.length})
            </button>
            {CATEGORIES.slice(0, 5).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === c.id
                    ? 'bg-[#0F2342] text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((v) => !v);
              setSubmittedSuccess(false);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {submittedSuccess && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-sm text-emerald-900 font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>Thank you! Your review has been published to our verified traveler wall below.</span>
          </div>
        )}

        {/* Interactive Add Review Form */}
        {showForm && (
          <form
            onSubmit={handleSubmitReview}
            className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-slate-900">
              Share Your Experience with Inter Gulf Travel
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="rev-name" className="block text-xs font-bold text-slate-800 mb-1">
                  Your Full Name *
                </label>
                <input
                  id="rev-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anna Müller"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                />
              </div>

              <div>
                <label htmlFor="rev-country" className="block text-xs font-bold text-slate-800 mb-1">
                  Country *
                </label>
                <input
                  id="rev-country"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. Germany"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                />
              </div>

              <div>
                <label htmlFor="rev-category" className="block text-xs font-bold text-slate-800 mb-1">
                  Tour Category
                </label>
                <select
                  id="rev-category"
                  value={categoryId}
                  onChange={(e) => {
                    setCategoryId(e.target.value);
                    const found = CATEGORIES.find((c) => c.id === e.target.value);
                    if (found) setTourTitle(`${found.name} Excursion`);
                  }}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="rev-quote" className="block text-xs font-bold text-slate-800 mb-1">
                Your Review *
              </label>
              <textarea
                id="rev-quote"
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Tell fellow travelers about your guide, boat, or desert safari experience..."
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-semibold text-red-700">
                {formError}
              </p>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#0F2342] text-white text-xs font-bold hover:bg-[#16325C] cursor-pointer"
              >
                Publish Review
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid matching reference screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-slate-600">{rev.date}</span>
                </div>
                <p className="text-sm text-slate-800 italic leading-relaxed">
                  “{rev.quote}”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-300 text-[#92400E] font-serif font-bold text-sm flex items-center justify-center shrink-0">
                  {rev.initial}
                </div>
                <div>
                  <div className="font-serif font-bold text-sm text-slate-900">
                    {rev.name}
                  </div>
                  <div className="text-xs font-medium text-slate-600">
                    {rev.country} · {rev.tourTitle}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination / Carousel Controls matching reference */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
            aria-label="Previous reviews page"
            className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-semibold text-slate-700">
            Showing {filteredReviews.length} Verified Reviews
          </span>
          <button
            type="button"
            onClick={() => setPageIndex((p) => p + 1)}
            aria-label="Next reviews page"
            className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 4. Bottom CTA Banner matching screenshot */}
      <section className="py-16 bg-[#0F2342] text-white text-center border-b border-slate-800">
        <div className="max-w-2xl mx-auto px-4 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Ready to Create Your Own Story?
          </h2>
          <p className="text-sm sm:text-base text-slate-200">
            Join thousands of happy travelers who trusted us with their Red Sea & Egyptian holiday
          </p>
          <div className="pt-2">
            <Link
              to="/tours"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold shadow-md transition-colors"
            >
              Browse Our Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
