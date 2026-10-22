import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, MARKETS_SERVED } from '../data/toursData';

export default function Footer() {
  return (
    <footer className="bg-[#0F2342] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/assets/extracted/logo.png"
                alt="Inter Gulf Travel"
                referrerPolicy="no-referrer"
                className="w-14 h-14 object-contain rounded-full bg-white p-1"
              />
              <div>
                <span className="block font-serif text-xl font-bold text-white">
                  {COMPANY_INFO.brandName}
                </span>
                <span className="block text-xs text-amber-400 font-medium">
                  Est. {COMPANY_INFO.establishedYear} · Hurghada, Egypt
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-200 leading-relaxed max-w-xs">
              {COMPANY_INFO.tagline}. Licensed Egyptian tour operator crafting unforgettable Red Sea diving, Sahara safaris, and historical excursions to Cairo & Luxor.
            </p>
            <div className="pt-1 text-xs text-slate-300 flex items-center gap-2">
              <span>27+ Years Experience</span>
              <span aria-hidden="true">·</span>
              <span>50K+ Guests</span>
              <span aria-hidden="true">·</span>
              <span>24/7 Support</span>
            </div>
          </div>

          {/* Column 2: Quick Links & Direct Page Routes */}
          <div>
            <h3 className="font-serif text-base font-bold text-amber-400 mb-4">
              Quick Links & Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <Link to="/tours?category=desert-safari" className="hover:text-amber-300 transition-colors">
                  Desert Safari Tours (/tours?category=desert-safari)
                </Link>
              </li>
              <li>
                <Link to="/tours?category=sea-adventures" className="hover:text-amber-300 transition-colors">
                  Sea Adventures (/tours?category=sea-adventures)
                </Link>
              </li>
              <li>
                <Link to="/tours?category=luxor" className="hover:text-amber-300 transition-colors">
                  Luxor Excursions (/tours?category=luxor)
                </Link>
              </li>
              <li>
                <Link to="/tours?category=cairo" className="hover:text-amber-300 transition-colors">
                  Cairo & Pyramids (/tours?category=cairo)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-300 transition-colors">
                  Our Story & Heritage (/about)
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-amber-300 transition-colors">
                  Photo Gallery (/gallery)
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-amber-300 transition-colors">
                  Client Reviews (/testimonials)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-300 transition-colors">
                  Contact & Map (/contact)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info + Map Preview */}
          <div>
            <h3 className="font-serif text-base font-bold text-amber-400 mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-amber-300 tabular-nums font-medium">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-amber-300 break-all">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>

            {/* Interactive Location Preview Card matching screenshot */}
            <div className="mt-4 bg-white rounded-xl p-3 text-slate-900 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#0F2342]">Hurghada Sheraton HQ</span>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline bg-blue-50 px-2 py-0.5 rounded border border-blue-200"
                >
                  <span>Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="relative h-24 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 300 100" className="w-full h-full object-cover">
                  <rect width="300" height="100" fill="#E2E8F0" />
                  <path d="M220 0 L260 100 L300 100 L300 0 Z" fill="#BAE6FD" />
                  <path d="M0 70 Q120 55 240 80" stroke="#CBD5E1" strokeWidth="6" fill="none" />
                  <path d="M80 0 L155 100" stroke="#FFFFFF" strokeWidth="8" fill="none" />
                  <path d="M20 35 L250 45" stroke="#FDE68A" strokeWidth="5" fill="none" />
                  <circle cx="150" cy="46" r="14" fill="#EF4444" fillOpacity="0.2" />
                  <circle cx="150" cy="46" r="6" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
                <span className="absolute bottom-1 right-2 text-[10px] font-medium text-slate-600 bg-white/90 px-1.5 rounded">
                  Sheraton Rd · Alnasr Mall
                </span>
              </div>
            </div>
          </div>

          {/* Column 4: Markets We Serve */}
          <div>
            <h3 className="font-serif text-base font-bold text-amber-400 mb-4">
              Markets We Serve
            </h3>
            <p className="text-xs text-slate-300 mb-3">
              Multilingual guides & tailored daily departures for guests from:
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {MARKETS_SERVED.slice(0, 8).map((m) => (
                <div
                  key={m.code}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 flex items-center gap-2 text-slate-100"
                >
                  <span className="font-mono font-bold text-amber-400">{m.code}</span>
                  <span className="truncate">{m.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Call & WhatsApp Action Buttons matching screenshot */}
        <div className="mt-12 pt-8 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-mono text-sm font-bold transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>{COMPANY_INFO.phone}</span>
          </a>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Inter Gulf Travel! I have a question about your Hurghada daily trips.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-colors shadow-md whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp 24/7 Support</span>
          </a>
        </div>

        <div className="mt-8 text-center text-xs text-slate-300 space-y-1">
          <p>جميع الحقوق محفوظة. <a href="https://azagency.online/" target="_blank" rel="noopener noreferrer" className="hover:underline font-semibold">A.Z Agency</a> 2026 ©</p>
          <p>
            Operated by <span className="text-amber-400 font-semibold">{COMPANY_INFO.brandName}</span> · Hurghada Red Sea Governorate, Egypt
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Quick Button */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
}
