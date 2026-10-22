import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Award, Heart, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import {
  COMPANY_INFO,
  ABOUT_VALUES,
  ABOUT_MILESTONES,
  MARKETS_SERVED,
} from '../data/toursData';

export default function AboutPage() {
  const renderValueIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-6 h-6" />;
      case 'Heart':
        return <Heart className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      default:
        return <Zap className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative bg-[#0B192C] text-white pt-16 pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/extracted/gallery-1.jpg"
            alt="Camel Caravan at Giza Pyramids"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/75 to-[#0B192C]/95" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400">
            <Calendar className="w-4 h-4" />
            <span>Established {COMPANY_INFO.establishedYear}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Our Story
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto">
            Over 25 years of creating unforgettable travel experiences across Egypt and beyond
          </p>
        </div>
      </section>

      {/* 2. 4 Overlapping KPI Cards (High Contrast Light Mode) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#B45309] tabular-nums">
              {COMPANY_INFO.yearsExperience}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">
              Years Experience
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#B45309] tabular-nums">
              {COMPANY_INFO.happyCustomers}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">
              Happy Customers
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#B45309] tabular-nums">
              {COMPANY_INFO.tourPackages}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">
              Tour Packages
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-md">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#B45309] tabular-nums">
              6
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">
              Core Markets Served
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE — Pioneers in Egyptian Tourism */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold text-[#B45309] tracking-wide">
              Who We Are
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Pioneers in Egyptian Tourism
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Established in 1997 in Egypt, <strong>Inter Gulf Travel</strong> has been one of the premier local receptive choices for travelers seeking authentic Egyptian experiences. Our journey began with a simple vision: to share the magic of Egypt with the world.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              We serve travelers from across Europe and the Middle East, providing exceptional daily tours, Red Sea adventures, and spiritual pilgrimage services. Our expertise in cultural excursions and Hajj & Umrah services has made us a trusted partner for guests worldwide.
            </p>

            <div className="pt-3 flex items-center gap-4">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-[#0F2342] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white">
                  IG
                </div>
                <div className="w-10 h-10 rounded-full bg-[#B45309] text-white font-bold text-xs flex items-center justify-center ring-2 ring-white">
                  EG
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center ring-2 ring-white">
                  RS
                </div>
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Led by expert professionals
                </div>
                <div className="text-xs font-medium text-slate-600">
                  25+ years of licensed Red Sea & Egyptology experience
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/tours"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2342] hover:bg-[#16325C] text-white text-xs font-bold transition-colors"
              >
                <span>Explore Our Curated Tours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 4-Photo Mosaic matching reference screenshot */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="/assets/extracted/gallery-2.jpg"
                alt="Great Sphinx of Giza"
                referrerPolicy="no-referrer"
                className="w-full h-44 object-cover rounded-2xl border border-slate-200 shadow-xs"
              />
              <img
                src="/assets/extracted/gallery-9.jpg"
                alt="Red Sea Scuba Diving"
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover rounded-2xl border border-slate-200 shadow-xs"
              />
            </div>
            <div className="space-y-4 pt-6">
              <img
                src="/assets/extracted/gallery-5.jpg"
                alt="Giza Pyramids Exploration"
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover rounded-2xl border border-slate-200 shadow-xs"
              />
              <img
                src="/assets/extracted/gallery-7.jpg"
                alt="Adventure Travel"
                referrerPolicy="no-referrer"
                className="w-full h-44 object-cover rounded-2xl border border-slate-200 shadow-xs"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR VALUES — What Drives Us */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-1.5">
            <span className="text-xs font-bold text-[#B45309]">Our Values</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              What Drives Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_VALUES.map((val) => (
              <div
                key={val.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3 shadow-2xs"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 text-[#B45309] flex items-center justify-center mx-auto">
                  {renderValueIcon(val.iconName)}
                </div>
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR JOURNEY — Milestones & Achievements Timeline */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-1.5">
          <span className="text-xs font-bold text-[#B45309]">Our Journey</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Milestones & Achievements
          </h2>
        </div>

        <div className="relative">
          {/* Center Timeline Line */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 -translate-x-1/2" />

          <div className="space-y-8">
            {ABOUT_MILESTONES.map((item) => (
              <div
                key={item.year}
                className={`relative flex flex-col sm:flex-row items-center ${
                  item.side === 'left' ? 'sm:justify-start' : 'sm:justify-end'
                }`}
              >
                {/* Center Marker */}
                <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#B45309] ring-4 ring-amber-100" />

                <div
                  className={`w-full sm:w-[45%] bg-white rounded-2xl border border-slate-200 p-5 shadow-xs ${
                    item.side === 'left' ? 'sm:text-right' : 'sm:text-left'
                  }`}
                >
                  <div className="font-serif text-2xl font-bold text-[#B45309] tabular-nums">
                    {item.year}
                  </div>
                  <h3 className="font-serif text-base font-bold text-slate-900 mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GLOBAL REACH — Markets We Serve */}
      <section className="py-16 bg-[#0F2342] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-amber-400">Global Reach</span>
            <h2 className="font-serif text-3xl font-bold text-white">
              Markets We Serve
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {MARKETS_SERVED.slice(0, 6).map((m) => (
              <div
                key={m.code}
                className="px-6 py-3.5 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center gap-3 text-sm"
              >
                <span className="font-mono text-base font-bold text-amber-400">{m.code}</span>
                <span className="font-semibold text-white">{m.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
