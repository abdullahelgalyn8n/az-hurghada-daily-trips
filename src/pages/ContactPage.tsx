import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Headphones,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/toursData';
import { validateContactForm, ContactFormInput } from '../utils/toursLogic';

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormInput>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm(formData);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* 1. Hero Banner matching Contact Us screenshot */}
      <section className="relative bg-[#0B192C] text-white pt-16 pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/extracted/gallery-6.jpg"
            alt="Hurghada Marina Support Center"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/80 to-[#0B192C]/95" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400">
            <Headphones className="w-4 h-4" />
            <span>24/7 Support</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-slate-200">
            We’d Love to Hear From You — Instant Assistance in English, German, Russian & Arabic
          </p>
        </div>
      </section>

      {/* 2. 4 Overlapping Contact Cards matching screenshot (High Contrast Light Mode) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 text-[#B45309] flex items-center justify-center mx-auto">
              <Phone className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-base font-bold text-slate-900">Phone</h2>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="block font-mono text-sm font-bold text-[#0F2342] hover:text-[#B45309] tabular-nums"
            >
              {COMPANY_INFO.phone}
            </a>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 text-[#B45309] flex items-center justify-center mx-auto">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-base font-bold text-slate-900">Email</h2>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="block text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#B45309] break-all"
            >
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 text-[#B45309] flex items-center justify-center mx-auto">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-base font-bold text-slate-900">Address</h2>
            <p className="text-xs sm:text-sm font-medium text-slate-700">
              {COMPANY_INFO.address}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 text-[#B45309] flex items-center justify-center mx-auto">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-base font-bold text-slate-900">Working Hours</h2>
            <p className="text-xs sm:text-sm font-semibold text-emerald-800">
              {COMPANY_INFO.workingHours}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Main 2-Column Section: Send us a Message + WhatsApp & Map */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Send us a Message Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">
              Send us a Message
            </h2>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h3 className="font-serif text-xl font-bold text-slate-900">
                  Message Received!
                </h3>
                <p className="text-sm text-slate-700">
                  Thank you, <strong>{formData.fullName}</strong>. Our Hurghada desk will reply to{' '}
                  <strong>{formData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#0F2342] text-white text-xs font-bold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-800 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                    />
                    {errors.fullName && (
                      <p className="text-xs font-semibold text-red-700 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-slate-800 mb-1">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                    />
                    {errors.email && (
                      <p className="text-xs font-semibold text-red-700 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-800 mb-1">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 234 567 8900"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-800 mb-1">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Tour Inquiry"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                    />
                    {errors.subject && (
                      <p className="text-xs font-semibold text-red-700 mt-1">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-800 mb-1">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your travel plans, hotel name, and preferred dates..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                  />
                  {errors.message && (
                    <p className="text-xs font-semibold text-red-700 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#0F2342] hover:bg-[#16325C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Quick Response on WhatsApp + Detailed Hurghada Sheraton Map */}
          <div className="lg:col-span-6 space-y-6">
            {/* Green WhatsApp Card matching reference screenshot */}
            <div className="rounded-2xl bg-[#16A34A] text-white p-7 shadow-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  Quick Response on WhatsApp
                </h2>
              </div>
              <p className="text-sm text-emerald-50">
                Get instant support and quick answers to your questions about pickup times, group discounts, and private charters.
              </p>
              <div>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Inter Gulf Travel! I would like to inquire about your Hurghada tours.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#15803D] hover:bg-emerald-50 text-sm font-bold shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Now</span>
                </a>
              </div>
            </div>

            {/* Interactive Map Card matching Hurghada Sheraton map in screenshot */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-base font-bold text-slate-900">
                    Hurghada Sheraton Road Office
                  </h3>
                  <p className="text-xs text-slate-600">
                    6RRV+JC, Hurghada 1, Red Sea Governorate 1966807, Egypt · Alnasr Mall Floor 4
                  </p>
                </div>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold whitespace-nowrap shrink-0"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative h-64 bg-slate-100">
                <svg viewBox="0 0 600 260" className="w-full h-full object-cover">
                  <rect width="600" height="260" fill="#F1F5F9" />
                  {/* Red Sea coastline on right */}
                  <path d="M430 0 L485 130 L520 260 L600 260 L600 0 Z" fill="#BAE6FD" />
                  {/* Major roads */}
                  <path d="M0 190 Q240 140 490 210" stroke="#CBD5E1" strokeWidth="10" fill="none" />
                  <path d="M160 0 L340 260" stroke="#FFFFFF" strokeWidth="14" fill="none" />
                  <path d="M40 90 L470 120" stroke="#FDE68A" strokeWidth="10" fill="none" />
                  <text x="200" y="175" fill="#475569" fontSize="11" fontWeight="600">
                    Sheraton Rd (El-Bahr)
                  </text>
                  <text x="495" y="70" fill="#0369A1" fontSize="12" fontWeight="700">
                    Red Sea Marina
                  </text>
                  {/* Pin Marker */}
                  <circle cx="300" cy="115" r="24" fill="#EF4444" fillOpacity="0.2" />
                  <circle cx="300" cy="115" r="9" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />
                </svg>

                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs rounded-xl p-3.5 border border-slate-200 shadow-md max-w-xs">
                  <div className="font-bold text-xs text-slate-900">Inter Gulf Travel HQ</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    Sheraton Road, Alnasr Mall Floor 4, Hurghada
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-xs font-bold text-amber-700">
                    <span>4.9 ★</span>
                    <span className="text-slate-500 font-normal">(50,000+ Guests)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
