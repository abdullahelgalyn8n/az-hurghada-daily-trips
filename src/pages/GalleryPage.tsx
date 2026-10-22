import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, X, ChevronLeft, ChevronRight, MapPin, ArrowRight } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/toursData';

const GALLERY_CATEGORIES: GalleryPhoto['category'][] = [
  'All',
  'Red Sea & Snorkeling',
  'Pyramids & Cairo',
  'Desert Safari',
  'Islands & Resorts',
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Banner matching Gallery screenshot */}
      <section className="relative bg-[#0B192C] text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/extracted/tour-snorkeling.jpg"
            alt="Red Sea Underwater Photography"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/90 via-[#0B192C]/75 to-[#0B192C]/85" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400">
            <Camera className="w-4 h-4" />
            <span>Visual Journey</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Photo Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto">
            Explore the beauty of our Red Sea, Sahara, and ancient Egyptian destinations through stunning photography
          </p>
        </div>
      </section>

      {/* 2. Filter Bar & 4x3 Photo Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0F2342] text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 4-Column Square Grid matching reference screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-xs hover:shadow-lg transition-all"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open ${photo.title} in lightbox`}
                className="w-full h-full text-left cursor-pointer"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
                  <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{photo.location}</span>
                  </span>
                  <h3 className="font-serif text-sm font-bold mt-0.5">{photo.title}</h3>
                </div>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="relative aspect-[16/10] bg-slate-950">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#B45309]">
                  {activePhoto.location} · {activePhoto.category}
                </div>
                <h2 className="font-serif text-xl font-bold text-slate-900">
                  {activePhoto.title}
                </h2>
                <p className="text-xs text-slate-700 mt-0.5">{activePhoto.caption}</p>
              </div>

              <Link
                to={`/tours/${activePhoto.relatedTourSlug}`}
                onClick={() => setLightboxIndex(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F2342] hover:bg-[#16325C] text-white text-xs font-bold whitespace-nowrap shrink-0"
              >
                <span>Book Matching Tour</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
