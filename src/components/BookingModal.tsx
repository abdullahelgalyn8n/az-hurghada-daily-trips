import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, MessageCircle, Calendar, Building2, User } from 'lucide-react';
import { TOURS } from '../data/toursData';
import { useApp } from '../context/AppContext';
import {
  calculateBookingTotal,
  validateBookingInput,
  buildWhatsAppBookingUrl,
} from '../utils/toursLogic';

export default function BookingModal() {
  const { activeBookingModalTourSlug, setActiveBookingModalTourSlug, currency, addBooking } = useApp();

  const tour = TOURS.find((t) => t.slug === activeBookingModalTourSlug);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [hotelName, setHotelName] = useState('');
  const [date, setDate] = useState('2026-11-15');
  const [customerName, setCustomerName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  if (!tour) return null;

  const calc = calculateBookingTotal({
    basePriceEur: tour.priceEur,
    adults,
    children,
    currency,
  });

  const totalFormatted = `${calc.currencySymbol}${calc.displayTotal.toFixed(2)}`;

  const handleClose = () => {
    setConfirmedId(null);
    setError(null);
    setActiveBookingModalTourSlug(null);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingInput({ hotelName, date, customerName });
    if (!validation.valid) {
      setError(validation.error || 'Please fill in all required fields.');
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
    hotelName: hotelName || 'Hurghada Resort',
    date: date || 'Upcoming',
    totalFormatted,
    customerName,
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Book ${tour.title}`}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
        <div className="bg-[#0F2342] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-amber-400">Instant Reservation</span>
            <h2 className="font-serif text-lg font-bold text-white line-clamp-1">{tour.title}</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close booking dialog"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedId ? (
          <div className="p-6 space-y-5 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-emerald-800">
                BOOKING CONFIRMED · #{confirmedId}
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-900">
                Your Adventure is Reserved!
              </h3>
              <p className="text-sm text-slate-700">
                We have registered your pickup from <strong>{hotelName}</strong> on <strong>{date}</strong> for{' '}
                <strong>{adults} Adult(s)</strong> and <strong>{children} Child(ren)</strong>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-sm space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-600">Tour Package:</span>
                <span className="font-semibold text-slate-900">{tour.shortTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Payment Method:</span>
                <span className="font-semibold text-slate-900">Pay Cash on Pickup (No Prepayment)</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="font-bold text-slate-900">Total Amount:</span>
                <span className="font-mono font-bold text-lg text-[#B45309]">{totalFormatted}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Ticket to WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirmBooking} className="p-6 space-y-4">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-amber-50/90 border border-amber-200">
              <div>
                <span className="text-xs font-semibold text-slate-700">Total Price ({adults}A, {children}C)</span>
                <div className="font-mono text-2xl font-bold text-[#B45309] tabular-nums">
                  {totalFormatted}
                </div>
              </div>
              <Link
                to={`/tours/${tour.slug}`}
                onClick={handleClose}
                className="text-xs font-bold text-[#0F2342] underline hover:text-[#B45309]"
              >
                View Full Tour Page →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Adults (12+ yrs)
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setAdults(num)}
                      className={`w-9 h-9 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                        adults === num
                          ? 'bg-[#0F2342] text-white border-[#0F2342]'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Children (50% Off)
                </label>
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setChildren(num)}
                      className={`w-9 h-9 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                        children === num
                          ? 'bg-[#0F2342] text-white border-[#0F2342]'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="modal-guest-name" className="block text-xs font-bold text-slate-800 mb-1">
                Lead Traveler Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  id="modal-guest-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Emma Schmidt"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#0F2342]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="modal-hotel-name" className="block text-xs font-bold text-slate-800 mb-1">
                  Hotel Name in Hurghada *
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    id="modal-hotel-name"
                    type="text"
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    placeholder="Enter hotel name"
                    className="w-full pl-9 pr-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#0F2342]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-tour-date" className="block text-xs font-bold text-slate-800 mb-1">
                  Tour Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    id="modal-tour-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#0F2342]"
                  />
                </div>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-xl bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Confirm Instant Booking
              </button>
              <a
                href={whatsappUrl}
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
    </div>
  );
}
