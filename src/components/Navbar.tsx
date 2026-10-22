import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Globe, Link2, Check, Menu, X, CalendarCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SupportedCurrency } from '../utils/toursLogic';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Tours', path: '/tours' },
  { label: 'About Us', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Reviews', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const { currency, setCurrency, bookings } = useApp();
  const location = useLocation();
  const [copiedLink, setCopiedLink] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);

  const currentFullPath = `${window.location.origin}${location.pathname}${location.search}`;

  const handleCopyPageLink = () => {
    try {
      navigator.clipboard.writeText(currentFullPath);
    } catch {
      // fallback ignored
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const cycleCurrency = () => {
    const order: SupportedCurrency[] = ['EUR', 'USD', 'GBP'];
    const next = order[(order.indexOf(currency) + 1) % order.length];
    setCurrency(next);
  };

  return (
    <>
      {/* Strict 1-Row 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 text-[#0F2342] font-serif text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/extracted/logo.png"
              alt="Inter Gulf Travel"
              referrerPolicy="no-referrer"
              className="w-10 h-10 object-contain rounded-full"
            />
            <span>Inter Gulf Travel</span>
          </Link>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-[#0F2342] border-[#B45309] font-bold'
                      : 'text-slate-700 border-transparent hover:text-[#0F2342] hover:border-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/tours"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-[#0F2342] hover:bg-[#16325C] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Book a Tour
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-800 hover:bg-slate-100 border border-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-2 shadow-lg">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    isActive
                      ? 'bg-[#0F2342] text-white'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Secondary Route & Currency Toolbar below header */}
      <div className="bg-slate-100 border-b border-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-700 overflow-hidden">
            <span className="font-semibold text-[#0F2342] whitespace-nowrap">Direct Page Link:</span>
            <code className="font-mono text-[11px] text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-300 truncate">
              hurghadadailytrips.com{location.pathname}{location.search}
            </code>
            <button
              type="button"
              onClick={handleCopyPageLink}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3 h-3 text-emerald-700" />
                  <span className="text-emerald-800">Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3 h-3 text-[#B45309]" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {bookings.length > 0 && (
              <button
                type="button"
                onClick={() => setBookingsOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold text-[#0F2342] bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalendarCheck className="w-3.5 h-3.5 text-[#92400E]" />
                <span>My Bookings ({bookings.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={cycleCurrency}
              aria-label={`Switch currency, current is ${currency}`}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3 h-3 text-[#0F2342]" />
              <span>GB English · {currency}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Saved Bookings Drawer Modal */}
      {bookingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Confirmed Tour Bookings"
        >
          <div className="bg-white w-full max-w-md h-full p-6 overflow-y-auto shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <h2 className="font-serif text-xl font-bold text-slate-900">Your Reserved Trips</h2>
                <button
                  type="button"
                  onClick={() => setBookingsOpen(false)}
                  aria-label="Close bookings drawer"
                  className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 space-y-4">
                {bookings.map((b) => (
                  <div key={b.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-600">
                      <span className="font-bold text-emerald-800">Confirmed · #{b.id}</span>
                      <span>{b.date}</span>
                    </div>
                    <Link
                      to={`/tours/${b.tourSlug}`}
                      onClick={() => setBookingsOpen(false)}
                      className="block font-serif font-bold text-slate-900 hover:text-[#B45309]"
                    >
                      {b.tourTitle}
                    </Link>
                    <p className="text-xs text-slate-700">
                      {b.adults} Adult(s), {b.children} Child(ren) · Pickup: {b.hotelName}
                    </p>
                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600">Total Guaranteed</span>
                      <span className="font-mono font-bold text-sm text-[#B45309]">{b.totalFormatted}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setBookingsOpen(false)}
              className="mt-6 w-full py-2.5 bg-[#0F2342] text-white text-sm font-semibold rounded-lg hover:bg-[#16325C]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
