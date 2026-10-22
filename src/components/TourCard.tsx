import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, Heart } from 'lucide-react';
import { TourItem } from '../data/toursData';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/toursLogic';

interface TourCardProps {
  tour: TourItem;
}

export default function TourCard({ tour }: TourCardProps) {
  const { currency, wishlistIds, toggleWishlist, setActiveBookingModalTourSlug } = useApp();
  const isSaved = wishlistIds.includes(tour.id);

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden">
      {/* Unobstructed Lead Image */}
      <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
        <Link to={`/tours/${tour.slug}`} className="block w-full h-full">
          <img
            src={tour.image}
            alt={tour.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(tour.id)}
          aria-label={isSaved ? `Remove ${tour.shortTitle} from saved list` : `Save ${tour.shortTitle}`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-600 text-rose-600' : 'text-slate-700'}`} />
        </button>
      </div>

      {/* Card Body - Clean Unboxed Metadata & High-Contrast Typography */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Unboxed Metadata Row with · Separators */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-600">
            <span className="text-[#B45309] font-bold">{tour.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{tour.duration}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-slate-800 font-bold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              {tour.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug group-hover:text-[#0F2342] transition-colors">
            <Link to={`/tours/${tour.slug}`} className="hover:underline">
              {tour.title}
            </Link>
          </h3>

          <p className="text-sm text-slate-700 line-clamp-2 leading-relaxed">
            {tour.summary}
          </p>
        </div>

        {/* Price & Action Footer */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] font-semibold text-slate-600">From</span>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-2xl font-bold text-[#B45309] tabular-nums">
                {formatPrice(tour.priceEur, currency)}
              </span>
              <span className="text-xs font-medium text-slate-600">/per person</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveBookingModalTourSlug(tour.slug)}
              className="px-3 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Quick Book
            </button>
            <Link
              to={`/tours/${tour.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#0F2342] hover:bg-[#16325C] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <span>Book Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
