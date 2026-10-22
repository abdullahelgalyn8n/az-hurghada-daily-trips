import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  FolderOpen,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { TOURS, CATEGORIES } from '../data/toursData';
import {
  filterAndSortTours,
  getCategoryCounts,
  DurationFilter,
  SortOption,
} from '../utils/toursLogic';
import TourCard from '../components/TourCard';

export default function ToursPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const categoriesWithCounts = useMemo(
    () => getCategoryCounts(TOURS, CATEGORIES),
    []
  );

  const filteredTours = useMemo(
    () =>
      filterAndSortTours(TOURS, {
        categoryId: activeCategory,
        searchQuery,
        durationFilter,
        sortBy,
      }),
    [activeCategory, searchQuery, durationFilter, sortBy]
  );

  const activeCategoryObj = categoriesWithCounts.find((c) => c.id === activeCategory);

  const handleSelectCategory = (catId: string) => {
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catId });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setDurationFilter('all');
    setSortBy('default');
    searchParams.delete('category');
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Page Hero Banner */}
      <section className="relative bg-[#0B192C] text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/extracted/gallery-1.jpg"
            alt="Egyptian Camel Caravan"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/75 to-[#0B192C]/95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
            <MapPin className="w-4 h-4" />
            <span>Discover Amazing Experiences</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Tours & Excursions
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto">
            Browse all {TOURS.length} curated daily trips from Hurghada across {CATEGORIES.length} specialized categories with free hotel pickup.
          </p>
        </div>
      </section>

      {/* Main Catalog Workspace: Sidebar + Filter Bar + Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Categories Sidebar matching screenshot */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs lg:sticky lg:top-28">
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-200">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-[#B45309] flex items-center justify-center shrink-0">
                <FolderOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-base font-bold text-slate-900">Categories</h2>
                <p className="text-xs text-slate-600">{CATEGORIES.length} categories</p>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleSelectCategory('all')}
                className={`w-full p-2.5 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#D97706] text-white font-bold shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/70'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      activeCategory === 'all' ? 'bg-white/20 text-white' : 'bg-amber-100 text-[#B45309]'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">All Tours</div>
                    <div
                      className={`text-[11px] tabular-nums ${
                        activeCategory === 'all' ? 'text-amber-100' : 'text-slate-600'
                      }`}
                    >
                      {TOURS.length} tours
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>

              {categoriesWithCounts.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`w-full p-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F2342] text-white font-bold shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-lg object-cover shrink-0 border border-slate-300"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{cat.name}</div>
                        <div
                          className={`text-[11px] tabular-nums ${
                            isSelected ? 'text-amber-300' : 'text-slate-600'
                          }`}
                        >
                          {cat.count} {cat.count === 1 ? 'tour' : 'tours'}
                        </div>
                      </div>
                    </div>
                    {isSelected && <ChevronRight className="w-4 h-4 text-amber-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Main Content: Search/Sort Bar + Tours Grid */}
          <div className="lg:col-span-9 space-y-6">
            {/* Search and Filter Bar */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  aria-label="Search tours"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tours by destination, activity, or keyword..."
                  className="w-full pl-10 pr-4 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-2 focus:outline-[#0F2342]"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  aria-label="Filter by duration"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
                  className="px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl focus:outline-2 focus:outline-[#0F2342] cursor-pointer"
                >
                  <option value="all">All Durations</option>
                  <option value="short">Short (2–3 Hours)</option>
                  <option value="half-day">Half Day (4–5 Hours)</option>
                  <option value="full-day">Full Day (8+ Hours)</option>
                </select>

                <select
                  aria-label="Sort tours"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl focus:outline-2 focus:outline-[#0F2342] cursor-pointer"
                >
                  <option value="default">Sort: Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Highest Rated</option>
                  <option value="duration-asc">Shortest Duration</option>
                </select>
              </div>
            </div>

            {/* Active Category Heading & Count */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  {activeCategoryObj ? activeCategoryObj.name : 'All Tours'}
                </h2>
                <p className="text-xs font-semibold text-slate-600 tabular-nums">
                  {filteredTours.length} {filteredTours.length === 1 ? 'tour' : 'tours'} available
                  {activeCategoryObj ? ` — ${activeCategoryObj.shortDesc}` : ''}
                </p>
              </div>

              {(activeCategory !== 'all' || searchQuery || durationFilter !== 'all' || sortBy !== 'default') && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200/80 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            {/* Tours Grid or Empty State */}
            {filteredTours.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
                <SlidersHorizontal className="w-10 h-10 text-slate-400 mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold text-slate-900">
                    No matching tours found
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Try clearing your search query or switching back to All Categories to explore our 18 daily excursions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#0F2342] text-white text-xs font-bold hover:bg-[#16325C] cursor-pointer"
                >
                  Show All {TOURS.length} Tours
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
